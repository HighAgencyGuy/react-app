import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './routes/Landing'
import Login from './routes/Auth/Login'
import Signup from './routes/Auth/Signup'
import Dashboard from './routes/Dashboard'
import Tickets from './routes/Tickets/Index'
import ProtectedRoute from './components/ProtectedRoute'
import Footer from './components/Footer'
import Header from './components/Header'

export default function App(){
  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/tickets" element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
