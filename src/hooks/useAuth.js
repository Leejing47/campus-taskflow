import { useEffect, useState } from "react"
import { getCurrentUser, loginUser, logoutUser, registerUser } from '@/features/auth/authService'

export function useAuth() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  function login(email, password) {
    const nextUser = loginUser(email, password)
    setUser(nextUser)
    return nextUser
  }

  function register(form) {
    return registerUser(form)
  }

  function logout() {
    logoutUser()
    setUser(null)
  }

  return { user, login, register, logout }
}