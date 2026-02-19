import React from 'react'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Badge({ className, variant = 'default', style, children, ...props }) {
  const base = 'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors'
  const variants = {
    default: 'bg-gray-900 text-white',
    secondary: 'bg-gray-100 text-gray-900',
  }

  return (
    <span className={cn(base, variants[variant], className)} style={style} {...props}>
      {children}
    </span>
  )
}
