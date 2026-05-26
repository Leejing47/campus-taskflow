import { useState } from "react"
import { useNavigate } from "react-router-dom"
import LoginForm from "@/features/auth/LoginForm"
import RegisterForm from "@/features/auth/RegisterForm"
import { useAuth } from "@/hooks/useAuth"

export default function LoginPage() {
  const [mode, setMode] = useState("login")
  const navigate = useNavigate()
  const { login, register } = useAuth()

  function handleLogin(email, password) {
    login(email, password)
    navigate('/')
  }
  return (
    <main className="auth-page">
      <section className="auth-panel">
        {mode === login ? (
          <LoginForm onLogin={handleLogin} onSwitch={() => setMode('register')} />
        ) : (
          <RegisterForm onRegister={register} onSwitch={() => setMode("login")} />
        )}
      </section>
    </main>
  )
}