import React from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

export function ProgressBar({ 
  value = 0, 
  max = 100, 
  className = '', 
  animated = true,
  showPercentage = false,
  label = ''
}) {
  const percentage = (value / max) * 100

  return (
    <div className={clsx('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showPercentage && (
            <span className="text-sm text-muted">{percentage.toFixed(1)}%</span>
          )}
        </div>
      )}
      <div className="w-full bg-surface/50 rounded-full h-3 overflow-hidden">
        <motion.div
          className={clsx(
            'progress-fill h-full',
            animated && 'animate-pulse-glow'
          )}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}