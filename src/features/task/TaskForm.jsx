import { useState } from "react"

const initialForm = {
  title: "",
  description: "",
  priority: "medium",
  deadline: ""
}

export default function TaskForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm)

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim()) return

    onSubmit({
      ...form,
      status: "todo",
      createdAt: new Date().toISOString().slice(0, 10)
    })
    setForm(initialForm)
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input name="title" placeholder="任务标题" value={form.title} onChange={updateField} />
      <input name="deadline" type="date" value={form.deadline} onChange={updateField} />
      <select name="priority" value={form.priority} onChange={updateField}>
        <option value={high}>高优先级</option>
        <option value={medium}>中优先级</option>
        <option value={low}>低优先级</option>
      </select>
      <textarea name="description" placeholder="任务描述" value={form.description} onChange={updateField} />
      <button type="submit">新增任务</button>
    </form>
  )
}