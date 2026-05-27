import CourseCard from "./CourseCard"

const weeks = [
  ["Monday", "周一"],
  ["Tuesday", "周二"],
  ["Wednesday", "周三"],
  ["Thursday", "周四"],
  ["Friday", "周五"],
  ["Saturday", "周六"],
  ["Sunday", "周日"],
]

export default function CourseTable({ courses, onDelete }) {
  return (
    <div className="course-table">
      {weeks.map(([key, label]) => (
        <section key={key} className="course-column">
          <h3>{label}</h3>
          {courses
            .filter(course => course.weekday === key)
            .map(course => (
              <CourseCard key={course.id} course={course} onDelete={onDelete} />
            ))}
        </section>
      ))}
    </div>
  )
}