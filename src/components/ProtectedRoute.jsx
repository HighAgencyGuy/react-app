import { Navigate, useLocation } from 'react-router-dom'
import { isAuthenticated } from '../utils/storage'

export default function ProtectedRoute({ children }){
  const loc = useLocation()
  if(!isAuthenticated()) {
    return <Navigate to="/auth/login" state={{ from: loc }} replace />
  }
  return children
}
