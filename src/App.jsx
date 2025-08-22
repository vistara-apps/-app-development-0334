import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Presale } from './pages/Presale'
import { Leaderboard } from './pages/Leaderboard'
import { Staking } from './pages/Staking'
import { Profile } from './pages/Profile'
import { PresaleProvider } from './contexts/PresaleContext'
import { UserProvider } from './contexts/UserContext'

function App() {
  return (
    <UserProvider>
      <PresaleProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/presale" element={<Presale />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/staking" element={<Staking />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AppShell>
      </PresaleProvider>
    </UserProvider>
  )
}

export default App