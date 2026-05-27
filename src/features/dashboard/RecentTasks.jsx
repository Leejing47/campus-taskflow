export default function RecentTasks({ tasks }) {
  return (
    <section className="page-card">
      <h2>最近任务</h2>
      <div className="list">
        {tasks.slice(0, 5).map(task => (
          <div className="list-row" key={task.id}>
            <span>{task.title}</span>
            <b>{task.status === "done" ? "已完成" : "待完成"}</b>
          </div>
        ))}
      </div>
    </section>
  )
}