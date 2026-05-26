import { Navigate, Route, Routes } from "react-router-dom"
import AppLayout from '@/layouts/AppLayout'
import ProtectedRoute from "./ProtectedRoute"
import DashboardPage from '@/pages/DashboardPage'
import TaskPage from '@/page/TaskPage'
import CoursePage from '@/page/CoursePage'
import NotePage from '@/page/NotePage'
import FilePage from '@/page/FilePage'
import MessagePage from '@/page/MessagePage'
import LoginPage from '@/page/LoginPage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }>
        <Route index element={<DashboardPage />} />
        <Route path="tasks" element={<TaskPage />} />
        <Route path="courses" element={<CoursePage />} />
        <Route path="notes" element={<NotePage />} />
        <Route path="files" element={<FilePage />} />
        <Route path="messages" element={<MessagePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}