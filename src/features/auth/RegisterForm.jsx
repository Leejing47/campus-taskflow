import { useState } from "react"

export default function RegisterForm({ onRegister, onSwitch }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState("")

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    setError("")

    if (!form.name || !form.email || !form.password) {
      setError("请填写完整信息")
      return
    }

    if (form.password.length < 6) {
      setError("密码至少 6 位")
      return
    }

    try {
      onRegister(form)
      onSwitch()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>注册</h1>
      <input name="name" placeholder="昵称" value={form.name} onChange={updateField} />
      <input name="email" placeholder="邮箱" value={form.email} onChange={updateField} />
      <input name="password" type="password" placeholder="密码" value={form.password} onChange={updateField} />
      {error && <p className="form-error">{error}</p>}
      <button type="submit">注册</button>
      <p>已有账号？<button type="button" className="link-button" onClick={onSwitch}>去登陆</button></p>
    </form>
  )
}