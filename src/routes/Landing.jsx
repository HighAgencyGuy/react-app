import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <h1>TheHaegency</h1>
          <p>Simple ticket management — create, track and resolve tickets with a clean UI.</p>
          <div className="cta">
            <Link to="/auth/login" className="btn">Login</Link>
            <Link to="/auth/signup" className="btn outline">Get Started</Link>
          </div>
        </div>
        <div className="hero-right">
          <div className="decor-circle decor-large" aria-hidden="true"></div>
        </div>
      </div>
      <div className="hero-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  )
}
