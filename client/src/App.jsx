import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Auth from './pages/Auth'
import Chat from './pages/Chat'
import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')))

  const handleLogin = (token, userData) => {
    setToken(token)
    setUser(userData)
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={token ? <Chat user={user} onLogout={handleLogout} /> : <Auth onLogin={handleLogin} />} 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App