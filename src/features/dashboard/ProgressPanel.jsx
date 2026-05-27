export default function ProgressPanel({ done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <section className="page-card">
      <h2>学习进度</h2>
      <div className="progress">
        <div style={{ width: `${percent}%` }}></div>
      </div>
      <p>当前完成率：{percent}%</p>
    </section>
  )
}