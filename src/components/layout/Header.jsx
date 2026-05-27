import { useNavigate } from "react-router-dom"
import { getCurrentUser, logoutUser } from "@/features/auth/authService"

export default function Header() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  function handleLogout() {
    logoutUser()
    navigate('/login')
  }

  return (
    <header className="header">
      <div>
        <h1>Campus TaskFlow</h1>
        <p>管理你的课程、任务、笔记和学习资料</p>
      </div>
      <div className="header-user">
        <span className="user-chip">{user?.name || "学生用户"}</span>
        <button onClick={handleLogout}>退出</button>
      </div>
    </header>
  )
}