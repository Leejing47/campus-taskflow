export default function TaskFilter({ filters, onChange }) {
  return (
    <div className="toolbar">
      <input
        placeholder="搜索任务"
        value={filters.keyword}
        onChange={(event) => onChange({ ...filters, keyword: event.target.value })}
      />
      <select value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value })}>
        <option value="all">全部状态</option>
        <option value="todo">待完成</option>
        <option value="done">已完成</option>
      </select>
      <select value={filters.priority} onChange={(event) => onChange({ ...filters, priority: event.target.value })}>
        <option value="all">全部优先级</option>
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
    </div>
  )
}