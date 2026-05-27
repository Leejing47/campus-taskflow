import { useEffect, useState } from "react"
import { courseApi } from "@/api/courseApi"
import { taskApi } from "@/api/taskApi"
import StatCard from "@/features/dashboard/StatCard"
import RecentTasks from "@/features/dashboard/RecentTasks"
import TodayCourses from "@/features/dashboard/TodayCourses"
import ProgressPanel from "@/features/dashboard/ProgressPanel"

export default function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    taskApi.list().then(setTasks)
    courseApi.list().then(setCourses)
  }, [])

  const doneTasks = tasks.filter(task => task.status === 'done').length

  return (
    <div className="dashboard">
      <div className="stat-grid">
        <StatCard title="总任务" value={tasks.length} />
        <StatCard title="已完成" value={doneTasks} tone="green" />
        <StatCard title="待完成" value={tasks.length - doneTasks} tone="orange" />
        <StatCard title="课程数" value={courses.length} tone="purple" />
      </div>
      <div className="two-column">
        <RecentTasks tasks={tasks} />
        <TodayCourses courses={courses} />
      </div>
      <ProgressPanel done={doneTasks} total={tasks.length} />
    </div>
  )
}