import { BrowserRouter } from "react-router-dom"
import { AppRouter } from './router'
import { AppProvider } from "./store/AppContext"

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppProvider>
  )
}