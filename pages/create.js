import { useState } from 'react'

export default function Create() {
  const [clientName, setClientName] = useState('')
  const [weddingDate, setWeddingDate] = useState('')
  const [events, setEvents] = useState([
    { date:'05', month:'MAR', name:'Event 1', duration:'6 HOUR MAX', location:'HYDERABAD', team:'5' }
  ])
  const [packageName, setPackageName] = useState('Harishankar package')
  const [packagePrice, setPackagePrice] = useState('985000')
  const [booking, setBooking] = useState('500000')
  const [second, setSecond] = useState('450000')
  const [finalAmt, setFinal] = useState('35000')

  function addEvent() {
    setEvents([...events, { date:'', month:'', name:'', duration:'', location:'', team:'' }])
  }

  function updateEvent(i, key, value) {
    const updated = [...events]
    updated[i][key] = value
    setEvents(updated)
  }

  async function handleGenerate() {
    try {
      const res = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientName, weddingDate, events, packageName, packagePrice, booking, second, finalAmt })
      })
      if (!res.ok) throw new Error('PDF generation failed')
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      window.open(url, '_blank')
    } catch (err) {
      console.error(err)
      alert('Failed to generate PDF. Check server logs.')
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h2 style={{margin:0}}>Create Proposal</h2>
        <div className="small">Harishankar Wedding Films</div>
      </header>

      <main style={{marginTop:18}}>
        <div className="card">
          <label>Client Name</label>
          <input className="input" value={clientName} onChange={e => setClientName(e.target.value)} placeholder="e.g. Manisha & Karthik" />

          <label style={{marginTop:8}}>Wedding Date</label>
          <input type="date" className="input" value={weddingDate} onChange={e => setWeddingDate(e.target.value)} />

          <h3 style={{marginTop:12}}>Events</h3>
          {events.map((ev, i) => (
            <div key={i} style={{marginBottom:10}}>
              <div className="row">
                <div className="col">
                  <label>Date</label>
                  <input className="input" value={ev.date} onChange={e => updateEvent(i, 'date', e.target.value)} />
                </div>
                <div className="col">
                  <label>Month</label>
                  <input className="input" value={ev.month} onChange={e => updateEvent(i, 'month', e.target.value)} />
                </div>
                <div className="col">
                  <label>Event</label>
                  <input className="input" value={ev.name} onChange={e => updateEvent(i, 'name', e.target.value)} />
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <label>Duration</label>
                  <input className="input" value={ev.duration} onChange={e => updateEvent(i, 'duration', e.target.value)} />
                </div>
                <div className="col">
                  <label>Location</label>
                  <input className="input" value={ev.location} onChange={e => updateEvent(i, 'location', e.target.value)} />
                </div>
                <div className="col">
                  <label>Team</label>
                  <input className="input" value={ev.team} onChange={e => updateEvent(i, 'team', e.target.value)} />
                </div>
              </div>
            </div>
          ))}

          <button className="btn" onClick={addEvent} style={{marginTop:6}}>+ Add Event</button>

          <h3 style={{marginTop:18}}>Package Details</h3>
          <input className="input" value={packageName} onChange={e => setPackageName(e.target.value)} placeholder="Package Name" />
          <input className="input" value={packagePrice} onChange={e => setPackagePrice(e.target.value)} placeholder="Package Price" />

          <h4 style={{marginTop:18}}>Payment Breakdown</h4>
          <div className="row">
            <div className="col"><input className="input" value={booking} onChange={e => setBooking(e.target.value)} placeholder="Booking" /></div>
            <div className="col"><input className="input" value={second} onChange={e => setSecond(e.target.value)} placeholder="Second" /></div>
            <div className="col"><input className="input" value={finalAmt} onChange={e => setFinal(e.target.value)} placeholder="Final" /></div>
          </div>

          <button className="btn" onClick={handleGenerate} style={{marginTop:20}}>Generate PDF</button>
        </div>
      </main>
    </div>
  )
}
