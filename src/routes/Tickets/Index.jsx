import { useState, useEffect } from 'react'
import { getTickets, saveTickets } from '../../utils/storage'
import TicketForm from './TicketForm'

function statusColor(status){
  if(status==='open') return 'tag green'
  if(status==='in_progress') return 'tag amber'
  return 'tag gray'
}

export default function Tickets(){
  const [tickets,setTickets] = useState([])
  const [editing,setEditing] = useState(null)
  const [showForm,setShowForm] = useState(false)
  const [toast,setToast] = useState(null)

  useEffect(()=> {
    setTickets(getTickets())
  },[])

  useEffect(()=> {
    if(toast){
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  },[toast])

  function createTicket(ticket){
    const newList = [...tickets, { ...ticket, id: Date.now() }]
    saveTickets(newList)
    setTickets(newList)
    setToast('Ticket created.')
  }

  function updateTicket(updated){
    const newList = tickets.map(t => t.id === updated.id ? updated : t)
    saveTickets(newList)
    setTickets(newList)
    setToast('Ticket updated.')
  }

  function removeTicket(id){
    if(!confirm('Delete this ticket?')) return
    const newList = tickets.filter(t => t.id !== id)
    saveTickets(newList)
    setTickets(newList)
    setToast('Ticket deleted.')
  }

  return (
    <div>
      <div className="dash-header">
        <h2>Tickets</h2>
        <div>
          <button className="btn" onClick={()=>{ setEditing(null); setShowForm(true); }}>New Ticket</button>
        </div>
      </div>

      {showForm && <TicketForm
        initial={editing}
        onCancel={()=>setShowForm(false)}
        onSubmit={(data) => { editing ? updateTicket(data) : createTicket(data); setShowForm(false) }}
      />}

      <div className="grid cols-3">
        {tickets.length === 0 && <div className="card">No tickets yet.</div>}
        {tickets.map(t => (
          <div key={t.id} className="card ticket-card">
            <div className="ticket-top">
              <h3>{t.title}</h3>
              <span className={statusColor(t.status)}>{t.status.replace('_',' ')}</span>
            </div>
            <p className="muted">{t.description}</p>
            <div className="card-actions">
              <button className="btn small" onClick={()=>{ setEditing(t); setShowForm(true); }}>Edit</button>
              <button className="btn small ghost" onClick={()=>removeTicket(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  )
}
