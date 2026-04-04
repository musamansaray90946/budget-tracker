import { useAuth } from './context/AuthContext'
import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

export default function App() {
  const { user } = useAuth()
  const [showRegister, setShowRegister] = useState(false)

  if (user) return <Dashboard />
  if (showRegister) return <Register onSwitch={() => setShowRegister(false)} />
  return <Login onSwitch={() => setShowRegister(true)} />
}