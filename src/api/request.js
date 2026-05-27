import axios from 'axios'

const request = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000
})

request.interceptors.request.use(config => {
  return config
})

request.interceptors.response.clear.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || "请求失败"
    return Promise.reject(new Error(message))
  }
)

export default request