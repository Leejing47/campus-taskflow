import { use } from "react"
import { getStorage, setStorage, removeStorage } from "../../utils/storage"

const USER_KEY = 'campus_user'
const USERS_KEY = 'campus_users'

export function registerUser(form) {
  const user = getStorage(USERS_KEY, [])
  const exists = user.some(user => user.email === form.email)

  if (exists) {
    throw new Error('邮箱已注册')
  }

  const newUser = {
    id: Date.now(),
    name: form.name,
    email: form.email,
    password: form.password
  }

  setStorage(USERS_KEY, [...user, newUser])
  return newUser
}

export function loginUser(email, password) {
  const users = getStorage(USERS_KEY, [])
  const user = users.find(item => item.email === email && item.password === password)

  if (!user) {
    throw new Error('邮箱或密码错误')
  }

  const sessionUser = { id: user.id, name: user.name, email: user.email }
  setStorage(USER_KEY, sessionUser)
  return sessionUser
}

export function getCurrentUser() {
  return getStorage(USER_KEY)
}

export function logoutUser(){
  removeStorage(USER_KEY)
}