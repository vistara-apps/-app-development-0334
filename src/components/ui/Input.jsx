import React from 'react'
import { cn } from '../../utils/cn'

const Input = React.forwardRef(({ 
  className, 
  type = "text",
  variant = "default",
  icon: Icon,
  ...props 
}, ref) => {
  const baseClasses = "w-full px-4 py-3 bg-bg border border-muted/20 rounded-lg text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
  
  if (variant === "withIcon" && Icon) {
    return (
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
        <input
          type={type}
          className={cn(baseClasses, "pl-10", className)}
          ref={ref}
          {...props}
        />
      </div>
    )
  }
  
  return (
    <input
      type={type}
      className={cn(baseClasses, className)}
      ref={ref}
      {...props}
    />
  )
})

Input.displayName = "Input"

export default Input