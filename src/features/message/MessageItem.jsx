export default function MessageItem({ message, onToggle }) {
  return (
    <article className={`message-item ${message.read ? "read" : "unread"}`}>
      <div>
        <h3>{message.title}</h3>
        <p>{message.content}</p>
        <small>{message.type} · {message.createdAt}</small>
      </div>
      <button onClick={() => onToggle(message.id)}>{message.read ? "标为未读" : "标为已读"}</button>
    </article>
  )
}