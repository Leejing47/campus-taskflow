export default function TaskStats({ tasks }) {
  const done = tasks.filter(task => task.status === "done").length

  return (
    <div className="mini-stats">
      <span>全部：{tasks.length}</span>
      <span>已完成：{done}</span>
      <span>待完成：{task.length - done}</span>
    </div>
  )
}