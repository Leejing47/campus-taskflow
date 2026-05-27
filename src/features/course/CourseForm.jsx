import { useState } from "react"

const initialForm = {
  name: "",
  teacher: "",
  weekday: "Monday",
  startTime: "",
  endTime: "",
  location: ""
}

export default function CourseForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm)

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) return
    onSubmit(form)
    setForm(initialForm)
  }

  return (
    <form className="course-form" onSubmit={submit}>
      <input name="name" placeholder="课程名称" value={form.name} onChange={updateField} />
      <input name="teacher" placeholder="教师" value={form.teacher} onChange={updateField} />
      <select name="weekday" value={form.weekday} onChange={updateField}>
        <option value="Monday">周一</option>
        <option value="Tuesday">周二</option>
        <option value="Wednesday">周三</option>
        <option value="Thursday">周四</option>
        <option value="Friday">周五</option>
        <option value="Saturday">周六</option>
        <option value="Sunday">周日</option>
      </select>
      <input name="startTime" type="time" value={form.startTime} onChange={updateField} />
      <input name="endTime" type="time" value={form.endTime} onChange={updateField} />
      <input name="location" placeholder="地点" value={form.location} onChange={updateField} />
      <button type="submit">添加课程</button>
    </form>
  )
}