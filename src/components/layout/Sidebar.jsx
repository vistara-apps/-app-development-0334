import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Coins, 
  Trophy, 
  Sparkles, 
  User,
  Home
} from 'lucide-react'

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Dashboard' },
    { to: '/presale', icon: Coins, label: 'Presale' },
    { to: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { to: '/daily-spin', icon: Sparkles, label: 'Daily Spin' },
    { to: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <motion.aside 
      className="w-64 bg-surface border-r border-muted/10 p-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-muted hover:text-text hover:bg-muted/10'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  )
}

export default Sidebar