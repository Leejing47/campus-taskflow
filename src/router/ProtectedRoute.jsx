import { Navigate } from "react-router-dom"
import { getCurrentUser } from '@/features/auth/authService'

export default function ProtectedRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />
}