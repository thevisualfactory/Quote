import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const RUST = "#B7410E";
const BLACK = "#1A1A1A";

function registerFonts(doc) {
  const fontsDir = path.join(process.cwd(), "public", "fonts");
  try {
    doc.registerFont("Futura", path.join(fontsDir, "HFUNP.TTF"));
    doc.registerFont("Futura-Bold", path.join(fontsDir, "HFUNB.TTF"));
    doc.registerFont("Futura-Condensed", path.join(fontsDir, "HFUNCP.TTF"));
    doc.registerFont("Futura-Condensed-Bold", path.join(fontsDir, "HFUNCB.TTF"));
  } catch (err) {
    console.warn("Font registration failed:", err);
  }
}

function drawDivider(doc, y) {
  const margin = 60;
  const lineWidth = doc.page.width - margin * 2;
  doc.strokeColor(RUST).lineWidth(1).moveTo(margin, y).lineTo(margin + lineWidth, y).stroke();
}

function drawLogoBottomRight(doc) {
  const logoPath = path.join(process.cwd(), "public", "hswf.png");
  if (fs.existsSync(logoPath)) {
    const imgWidth = 120;
    const x = doc.page.width - imgWidth - 60;
    const y = doc.page.height - 120;
    doc.image(logoPath, x, y, { width: imgWidth });
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const body = req.body || {};
    const clientName = body.clientName || "";
    const events = Array.isArray(body.events) ? body.events : [];
    const packageName = body.packageName || "";
    const packagePrice = body.packagePrice || "";
    const booking = body.booking || "";
    const second = body.second || "";
    const finalAmt = body.finalAmt || "";

    res.setHeader("Content-Type", "application/pdf");

    const doc = new PDFDocument({ size: "A4", margin: 60 });
    registerFonts(doc);
    doc.pipe(res);

    // Page 1 — Quotation
    doc.font("Futura-Bold").fontSize(32).fillColor(RUST).text("Quotation", { align: "center" });
    doc.moveDown(0.5);
    doc.font("Futura").fontSize(14).fillColor(BLACK).text("Harishankar Wedding Films", { align: "center" });
    drawDivider(doc, 200);
    doc.addPage();

    // Page 2 — Intro
    doc.font("Futura-Bold").fontSize(20).fillColor(RUST).text("Weddings, the Harishankar Way", { align: "left" });
    doc.moveDown(0.5);
    doc.font("Futura").fontSize(11).fillColor(BLACK).text(
      "Some stories are too precious to be told in a single frame. At Harishankar Wedding Films, we craft cinematic narratives that hold your moments forever. Below is your personalized quotation proposal.",
      { align: "left", width: 480 }
    );
    drawDivider(doc, 220);
    doc.addPage();

    // Page 3 — Event Details
    doc.font("Futura-Bold").fontSize(18).fillColor(RUST).text("Event Details", { align: "left" });
    drawDivider(doc, 100);

    const perPage = 6;
    const totalPages = Math.max(1, Math.ceil(events.length / perPage));
    const startY = 130;
    const rowHeight = 100;
    let y = startY;

    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (y > 700) {
        doc.addPage();
        y = startY;
        doc.font("Futura-Bold").fontSize(18).fillColor(RUST).text("Event Details (contd.)", { align: "left" });
        drawDivider(doc, 100);
        y += 30;
      }

      doc.font("Futura-Bold").fontSize(12).fillColor(RUST).text(`${ev.name || ""}`, 70, y);
      doc.font("Futura").fontSize(10).fillColor(BLACK).text(
        `Date: ${ev.date || ""} ${ev.month || ""}  |  Duration: ${ev.duration || ""}  |  Location: ${ev.location || ""}  |  Team: ${ev.team || ""}`,
        70,
        y + 20
      );
      drawDivider(doc, y + 60);
      y += rowHeight;
    }

    doc.addPage();

    // Page 4 — Additional Services
    doc.font("Futura-Bold").fontSize(18).fillColor(RUST).text("Additional Services", 60, 80);
    drawDivider(doc, 100);
    doc.moveDown(1);

    const addons = [
      ["The Social Scoop", "15,000/- per event"],
      ["Soul Score", "2,00,000/-"],
      ["Heritage Album", "550/- per sheet"],
      ["Drone Coverage", "25,000/- per event"],
      ["Live Streaming", "20,000/- per event"],
      ["LED Screen (8x12)", "30,000/- per event"],
      ["Jimmy Jib Crane", "30,000/- per event"]
    ];

    doc.font("Futura").fontSize(11).fillColor(BLACK);
    addons.forEach(([name, price]) => {
      doc.text(`• ${name} — ${price}`, { indent: 20 });
      doc.moveDown(0.4);
    });

    doc.addPage();

    // Page 5 — Thank You
    doc.font("Futura-Bold").fontSize(18).fillColor(RUST).text("Thank You", 60, 80);
    drawDivider(doc, 100);
    doc.font("Futura").fontSize(10).fillColor(BLACK).text(
      "TEAM ACCOMMODATION & TRAVEL: For all events held outside Hyderabad, the client is responsible for arranging and covering the team’s accommodation and travel expenses.\n\nEVENT SIZE & PRICING: The quoted prices are based on the current size and scale of the wedding events and are subject to change.\n\nDELIVERABLES: All final deliverables will be provided within 100 days after the completion of the event and receipt of full payment.\n\nDATA STORAGE REQUIREMENTS: To ensure data safety and storage, the client must provide required drives prior to the first event.\n\nADVANCE PAYMENT & BOOKING: The booking is confirmed only upon receipt of the advance payment.\n\nCANCELLATION POLICY: In case of cancellation by the client, 50% of the advance amount will be retained as a non-refundable cancellation fee.\n\nEXCLUSIVE COVERAGE: To maintain the integrity and quality of our work, exclusive photography and videography coverage is recommended.",
      60,
      130,
      { width: 470 }
    );
    drawLogoBottomRight(doc);

    doc.end();
  } catch (err) {
    console.error("PDF generation failed:", err);
    res.status(500).json({ error: "PDF generation failed" });
  }
}
