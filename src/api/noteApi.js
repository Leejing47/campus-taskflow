import request from "./request"

export const noteApi = {
  list: () => request.get("/notes"),
  create: (data) => request.post("/notes", data),
  update: (id, data) => request.patch(`/notes/${id}`, data),
  remove: (id) => request.delete(`/notes/${id}`)
}