import { create } from "axios"
import request from "./request"

export const taskApi = {
  list: () => request.get("/tasks"),
  create: (data) => request.post("/tasks", data),
  update: (id, data) => request.patch(`/tasks/${id}`, data),
  remove: (id) => request.delete(`/tasks/${id}`)
}