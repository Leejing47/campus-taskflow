import request from "./request"

export const courseApi = {
  list: () => request.get("/courses"),
  create: (data) => request.post("/courses", data),
  update: (id, data) => request.patch(`/courses/${id}`, data),
  remove: (id) => request.delete(`/courses/${id}`)
}