import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  className = "", 
  variant = "animated",
  showPercentage = true,
  label = ""
}) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  return (
    <div className={cn("w-full", className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm text-muted">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-medium text-text">
              {percentage.toFixed(1)}%
            </span>
          )}
        </div>
      )}
      
      <div className="h-3 bg-muted/20 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: variant === "animated" ? 2 : 0.3,
            ease: "easeOut"
          }}
        />
      </div>
    </div>
  )
}

export default ProgressBar