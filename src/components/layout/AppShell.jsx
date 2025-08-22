import React from 'react'
import { motion } from 'framer-motion'
import Header from './Header'
import Sidebar from './Sidebar'

const AppShell = ({ children, variant = "dashboard" }) => {
  return (
    <div className="min-h-screen bg-bg flex">
      {variant === "dashboard" && <Sidebar />}
      <div className="flex-1 flex flex-col">
        <Header />
        <motion.main 
          className="flex-1 p-6 max-w-7xl mx-auto w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  )
}

export default AppShell