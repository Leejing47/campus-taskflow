import { createContext, useContext, useState } from "react"
import { getCurrentUser } from "@/features/auth/authService"

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())
  const [theme, setTheme] = useState("light")

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  return useContext(AppContext)
}