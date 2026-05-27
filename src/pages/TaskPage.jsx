import { useEffect, useMemo, useState } from "react"
import { taskApi } from "@/api/taskApi"
import TaskFilter from "@/features/task/TaskFilter"
import TaskForm from "@/features/task/TaskForm"
import TaskList from "@/features/task/TaskList"
import TaskStats from "@/features/task/TaskStats"

export default function TaskPage() {
  const [tasks, setTasks] = useState([])
  const [filters, setFilters] = useState({ keyword: "", status: "all", priority: "all" })

  useEffect(() => {
    taskApi.list().then(setTasks)
  }, [])

  async function addTask(task) {
    const created = await taskApi.create(task)
    setTasks([created, ...tasks])
  }

  async function toggleTask(task) {
    const nextStatus = task.status === "done" ? "todo" : "done"
    const updated = await taskApi.update(task.id, { status: nextStatus })
    setTasks(tasks.map(item => item.id === task.id ? { ...item, ...updated } : item))
  }

  async function deleteTask(task) {
    await taskApi.remove(id)
    setTasks(tasks.filter(task => task.id !== id))
  }

  const visibleTasks = useMemo(() => {
    return tasks
      .filter(task => task.title.includes(filters.keyword))
      .filter(task => filters.status === "all" || task.status === filters.status)
      .filter(task => filters.priority === "all" || task.priority === filters.priority)
      .sort((a, b) => String(a.deadline).localeCompare(String(b.deadline)))
  }, [tasks, filters])
  return (
    <div className="page-stack">
      <section className="page-card">
        <h2>任务管理</h2>
        <TaskStats tasks={tasks} />
        <TaskForm onSubmit={addTask} />
      </section>
      <section className="page-card">
        <TaskFilter filters={filters} onChange={setFilters} />
        <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
      </section>
    </div>
  )
}