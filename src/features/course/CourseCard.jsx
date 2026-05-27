export default function CourseCard({ course, onDelete }) {
  return (
    <article className="course-card">
      <h3>{course.name}</h3>
      <p>{course.startTime} - {course.endTime}</p>
      <p>{course.teacher} · {course.location}</p>
      <button onClick={() => onDelete(course.id)}>删除</button>
    </article>
  )
}