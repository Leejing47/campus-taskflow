import { useState } from "react"

export default function FileUploader({ onSubmit }) {
  const [form, setForm] = useState({ name: "", type: "PDF", url: "" })

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) return
    onSubmit({
      ...form,
      id: Date.now(),
      size: `${Math.ceil(Math.random() * 8)} MB`,
      createdAt: new Date().toISOString().slice(0, 10)
    })
    setForm({ name: "", type: "PDF", url: "" })
  }

  return (
    <form className="file-uploader" onSubmit={submit}>
      <input name="name" placeholder="资料名称" value={form.name} onChange={updateField} />
      <select name="type" value={form.type} onChange={updateField}>
        <option>PDF</option>
        <option>图片</option>
        <option>链接</option>
        <option>其他</option>
      </select>
      <input name="url" placeholder="资料链接，可选" value={form.url} onChange={updateField} />
      <button type="submit">添加资料</button>
    </form>
  )
}