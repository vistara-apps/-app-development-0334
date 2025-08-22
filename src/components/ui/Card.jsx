import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Card = React.forwardRef(({ 
  className, 
  variant = "default", 
  children, 
  ...props 
}, ref) => {
  const baseClasses = "card p-6"
  const variantClasses = variant === "gradient-border" ? "gradient-border" : ""
  
  return (
    <motion.div
      ref={ref}
      className={cn(baseClasses, variantClasses, className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
      {...props}
    >
      {variant === "gradient-border" ? (
        <div className="relative z-10 h-full">
          {children}
        </div>
      ) : (
        children
      )}
    </motion.div>
  )
})

Card.displayName = "Card"

export default Card