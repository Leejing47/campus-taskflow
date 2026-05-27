export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <article className={`task-item ${task.status}`}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <small>截止：{task.deadline || "未设置"} · 优先级：{task.priority}</small>
      </div>
      <div className="row-actions">
        <button onClick={() => onToggle(task)}>{task.status === "done" ? "恢复" : "完成"}</button>
        <button className="danger-button" onClick={() => onDelete(task.id)}>删除</button>
      </div>
    </article>
  )
}