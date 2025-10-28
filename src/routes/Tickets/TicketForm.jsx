import { useState } from 'react'
import { validateTicket, allowedStatus } from '../../utils/validators'

export default function TicketForm({ initial, onSubmit, onCancel }){
  const [title,setTitle] = useState(initial?.title || '')
  const [description,setDescription] = useState(initial?.description || '')
  const [status,setStatus] = useState(initial?.status || 'open')
  const [errors,setErrors] = useState({})

  function submit(e){
    e.preventDefault()
    const err = validateTicket({ title, status, description })
    setErrors(err)
    if(Object.keys(err).length === 0){
      const payload = { id: initial?.id || Date.now(), title: title.trim(), description: description.trim(), status, priority: 'normal' }
      onSubmit(payload)
    }
  }

  return (
    <div className="card form-card">
      <h3>{initial ? 'Edit Ticket' : 'New Ticket'}</h3>
      <form onSubmit={submit}>
        <label htmlFor="ticket-title">Title
          <input id="ticket-title" value={title} onChange={e=>setTitle(e.target.value)} aria-invalid={errors.title ? 'true' : 'false'} />
          {errors.title && <div className="inline-error" role="alert">{errors.title}</div>}
        </label>

        <label htmlFor="ticket-status">Status
          <select id="ticket-status" value={status} onChange={e=>setStatus(e.target.value)} aria-invalid={errors.status ? 'true' : 'false'}>
            {allowedStatus.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <div className="inline-error" role="alert">{errors.status}</div>}
        </label>

        <label htmlFor="ticket-description">Description
          <textarea id="ticket-description" value={description} onChange={e=>setDescription(e.target.value)} aria-invalid={errors.description ? 'true' : 'false'} />
          {errors.description && <div className="inline-error" role="alert">{errors.description}</div>}
        </label>

        <div className="form-actions">
          <button type="submit" className="btn">{initial ? 'Save' : 'Create'}</button>
          <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
