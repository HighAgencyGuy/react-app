import { getTickets, logoutSession, getCurrentUser } from '../utils/storage'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const nav = useNavigate()
  const list = getTickets()
  const user = getCurrentUser()
  const total = list.length
  const open = list.filter(t=>t.status==='open').length
  const inProgress = list.filter(t=>t.status==='in_progress').length
  const closed = list.filter(t=>t.status==='closed').length

  function handleLogout(){
    logoutSession()
    nav('/auth/login')
  }

  return (
    <div>
      <div className="dash-header">
        <div>
          <h2>Dashboard</h2>
          {user && <p className="muted" style={{margin:0,marginTop:4}}>Welcome, {user.email}</p>}
        </div>
        <div>
          <button className="btn" onClick={()=>nav('/tickets')}>Manage Tickets</button>
          <button className="btn ghost" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="card-row">
        <div className="card"> <h3>Total</h3> <div className="stat">{total}</div></div>
        <div className="card"> <h3>Open</h3> <div className="stat green">{open}</div></div>
        <div className="card"> <h3>In Progress</h3> <div className="stat" style={{color:'var(--amber)'}}>{inProgress}</div></div>
        <div className="card"> <h3>Closed</h3> <div className="stat gray">{closed}</div></div>
      </div>
    </div>
  )
}
