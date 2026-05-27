import { useMemo, useState } from "react"
import MessageFilter from "@/features/message/MessageFilter"
import MessageList from "@/features/message/MessageList"

const initialMessage = [
  { id: 1, type: "任务提醒", title: "React 作业即将截止", content: "请在今晚 22:00 前完成任务模块", read: false, createdAt: "2026-05-26" },
  { id: 2, type: "课程提醒", title: "明天有前端工程化课程", content: "地点：教学楼 324", read: false, createdAt: "2026-05-27" },
  { id: 3, type: "系统通知", title: "欢迎使用 Campus TaskFlow", content: "开始规划你的学习节奏。", read: true, createdAt: "2026-05-27" },
]

export default function MessagePage() {
  const [messages, setMessages] = useState(initialMessage)
  const [status, setStatus] = useState("all")

  function toggleRead(id) {
    setMessages(messages.map(message => (
      message.id === id ? { ...message, read: !message.read } : message
    )))
  }

  function readAll() {
    setMessages(messages.map(message => ({ ...message, read: true })))
  }

  const visibleMessages = useMemo(() => {
    if (status === "read") return messages.filter(message => message.read)
    if (status === "unread") return messages.filter(message => !message.read)
    return messages
  }, [messages, status])

  return (
    <section className="page-card">
      <h2>消息中心</h2>
      <MessageFilter status={status} onChange={setStatus} onReadAll={readAll} />
      <MessageList messages={visibleMessages} onToggle={toggleRead} />
    </section>
  )
}