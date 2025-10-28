import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser, loginSession } from '../../utils/storage'

export default function Signup(){
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const [error,setError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if(!email || !pass || pass.length < 8){
      setError('Provide a valid email and password (min 8 chars).')
      return
    }

    // Register user
    const result = registerUser(email, pass)
    if(!result.success){
      setError(result.error)
      return
    }

    // Login the new user
    loginSession({ email })
    navigate('/dashboard')
  }

  return (
    <div className="auth-card">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="signup-email">Email<input id="signup-email" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/></label>
        <label htmlFor="signup-password">Password<input id="signup-password" value={pass} onChange={e=>setPass(e.target.value)} type="password" required minLength={8}/></label>
        {error && <div className="inline-error" role="alert">{error}</div>}
        <button type="submit" className="btn">Sign up</button>
      </form>
      <p>Already have an account? <Link to="/auth/login">Login</Link></p>
    </div>
  )
}
