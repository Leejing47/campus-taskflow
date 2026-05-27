import { HashRouter } from 'react-router-dom'
import { AppRouter } from './router'
import { AppProvider } from "./store/AppContext"

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppRouter />
      </HashRouter>
    </AppProvider>
  )
}