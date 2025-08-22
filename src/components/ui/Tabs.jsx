import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Tabs = ({ tabs, defaultTab = 0, className = "" }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <div className={cn("w-full", className)}>
      <div className="flex space-x-1 bg-bg border border-muted/20 rounded-lg p-1">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={cn(
              "relative flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200",
              activeTab === index
                ? "text-white"
                : "text-muted hover:text-text"
            )}
          >
            {activeTab === index && (
              <motion.div
                className="absolute inset-0 bg-primary rounded-md"
                layoutId="activeTab"
                transition={{ duration: 0.2 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {tabs[activeTab]?.content}
        </motion.div>
      </div>
    </div>
  )
}

export default Tabs