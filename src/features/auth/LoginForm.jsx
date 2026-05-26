import { useState } from "react"

export default function LoginForm({ onLogin, onSwitch }) {
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    setError("")

    if (!form.email || !form.password) {
      setError("请输入邮箱和密码")
      return
    }

    try {
      onLogin(form.email, form.password)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>登录</h1>
      <input name="email" placeholder="邮箱" value={form.email} onChange={updateField} />
      <input name="password" type="password" placeholder="密码" value={form.password} onChange={updateField} />
      {error && <p className="form-error">{error}</p>}
      <button type="submit">登录</button>
      <p>没有账号？<button type="button" className="link-button" onClick={onSwitch}>去注册</button></p>
    </form>
  )
}