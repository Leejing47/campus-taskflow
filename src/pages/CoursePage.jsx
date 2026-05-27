import { useEffect, useState } from "react"
import { courseApi } from "@/api/courseApi"
import CourseForm from "@/features/course/CourseForm"
import CourseTable from "@/features/course/CourseTable"

export default function CoursePage() {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    courseApi.list().then(setCourses)
  }, [])

  async function addCourse(course) {
    const created = await courseApi.create(course)
    setCourses([...courses, created])
  }

  async function deleteCourse(id) {
    await courseApi.remove(id)
    setCourses(courses.filter(course => course !== id))
  }

  return (
    <div className="page-stack">
      <section className="page-card">
        <h2>课程表</h2>
        <CourseForm onSubmit={addCourse} />
      </section>
      <CourseTable courses={courses} onDelete={deleteCourse} />
    </div>
  )
}