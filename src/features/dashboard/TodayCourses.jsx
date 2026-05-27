export default function TodayCourses({ courses }) {
  return (
    <section className="page-card">
      <h2>今日课程</h2>
      <div className="list">
        {courses.map((course) => (
          <div className="list-row" key={course.id}>
            <span>{course.name}</span>
            <b>{course.startTime}</b>
          </div>
        ))}
      </div>
    </section>
  )
}