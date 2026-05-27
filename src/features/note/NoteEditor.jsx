import { useState } from "react"

export default function NoteEditor({ onSubmit }) {
  const [form, setForm] = useState({ title: "", tags: "", content: "" })

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim()) return

    onSubmit({
      title: form.title,
      content: form.content,
      tags: form.tags.split(",").map(tag => tag.trim()).filter(Boolean),
      createdAt: new Date().toISOString().slice(0, 10)
    })

    setForm({ title: "", tags: "", content: "" })
  }

  return (
    <form className="note-editor" onSubmit={submit}>
      <input name="title" placeholder="笔记标题" value={form.title} onChange={updateField} />
      <input name="tags" placeholder="标签，用英文逗号分隔" value={form.tags} onChange={updateField} />
      <textarea name="content" placeholder="支持 Markdown 内容" value={form.content} onChange={updateField} />
      <button type="submit">保存笔记</button>
    </form>
  )
}