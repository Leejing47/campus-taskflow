export function getStorage(key, fallback = null) {
  const value = localStorage.getItem(key)
  return value ? JSON.parse(value) : fallback
}

export function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeStorage(key) {
  localStorage.removeItem(key)
}