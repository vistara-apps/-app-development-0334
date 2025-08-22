import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import Presale from './pages/Presale'
import Leaderboard from './pages/Leaderboard'
import DailySpin from './pages/DailySpin'
import Profile from './pages/Profile'

function App() {
  return (
    <motion.div 
      className="min-h-screen bg-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/presale" element={<Presale />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/daily-spin" element={<DailySpin />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </AppShell>
    </motion.div>
  )
}

export default App