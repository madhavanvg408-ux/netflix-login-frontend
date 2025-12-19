import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="max-w-2xl p-8">
        <h1 className="text-4xl font-bold mb-4">Welcome to your Dashboard</h1>
        <p className="mb-6 text-gray-300">This is a dummy dashboard page after successful login.</p>
        <button onClick={handleLogout} className="btn-netflix">Logout</button>
      </div>
    </div>
  )
}