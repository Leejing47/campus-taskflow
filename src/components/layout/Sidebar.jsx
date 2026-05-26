import { NavLink } from "react-router-dom"

const menus = [
  { path: '/', label: '仪表盘' },
  { path: '/tasks', label: '任务' },
  { path: '/courses', label: '课程' },
  { path: '/notes', label: '笔记' },
  { path: '/files', label: '资料' },
  { path: '/messages', label: '消息' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>TaskFlow</h2>
      <nav>
        {menus.map(item => (
          <NavLink key={item.path} to={item.path} end={item.path === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}