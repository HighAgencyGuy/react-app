import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { loginSession, validateUser } from '../../utils/storage'

export default function Login(){
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const [error,setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if(!email || !pass){
      setError('Email and password required.')
      return
    }
    
    // Validate credentials
    const user = validateUser(email, pass)
    console.log('Login attempt:', { email, passLength: pass.length, user })
    if(user){
      loginSession({ email })
      navigate(from, { replace: true })
    } else {
      setError('Invalid email or password. Please check your credentials.')
    }
  }

  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email<input id="login-email" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/></label>
        <label htmlFor="login-password">Password<input id="login-password" value={pass} onChange={e=>setPass(e.target.value)} type="password" required/></label>
        {error && <div className="inline-error" role="alert">{error}</div>}
        <button type="submit" className="btn">Login</button>
      </form>
      <p>Don&apos;t have an account? <Link to="/auth/signup">Sign up</Link></p>
    </div>
  )
}
