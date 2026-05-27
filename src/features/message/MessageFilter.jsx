export default function MessageFilter({ status, onChange, onReadAll }) {
  return (
    <div className="toolbar">
      <select value={status} onChange={e => onChange(e.target.value)}>
        <option value="all">全部消息</option>
        <option value="unread">未读</option>
        <option value="read">已读</option>
      </select>
      <button onClick={onReadAll}>全部已读</button>
    </div>
  )
}