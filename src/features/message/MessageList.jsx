import MessageItem from "./MessageItem"

export default function MessageList({ messages, onToggle }) {
  if (messages.length === 0) {
    return <div className="empty">暂无消息</div>
  }

  return (
    <div className="message-list">
      {messages.map(message => (
        <MessageItem key={message.id} message={message} onToggle={onToggle} />
      ))}
    </div>
  )
}