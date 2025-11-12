import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 style={{margin:0}}>Harishankar Quote Builder</h1>
          <div className="small">Create elegant quotation PDFs</div>
        </div>
        <div>
          <Link href="/create" className="btn">Create Proposal</Link>
        </div>
      </header>

      <main style={{marginTop:20}}>
        <div className="card">
          <h2 style={{marginTop:0}}>Saved Proposals</h2>
          <p className="small">
            This starter app generates a preview PDF using your HFUN fonts and logo.
            Click Create Proposal to begin.
          </p>
        </div>
      </main>
    </div>
  );
}
