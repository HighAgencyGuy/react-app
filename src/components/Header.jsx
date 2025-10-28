import { Link, useNavigate } from 'react-router-dom'
import { isAuthenticated, logoutSession } from '../utils/storage'

export default function Header(){
  const nav = useNavigate()
  const auth = isAuthenticated()

  function handleLogout(){
    logoutSession()
    nav('/auth/login')
  }

  return (
    <header className="site-header">
      <div className="container-inner">
        <div className="brand"><Link to="/">TheHaegency</Link></div>
        <nav className="nav">
          <Link to="/">Home</Link>
          {auth ? <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/tickets">Tickets</Link>
            <button className="btn ghost small" onClick={handleLogout}>Logout</button>
          </> : <Link to="/auth/login">Login</Link>}
        </nav>
      </div>
    </header>
  )
}
