import React from 'react'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Button({ className, style, children, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
        'h-9 px-4 py-2 cursor-pointer',
        'hover:opacity-90 active:opacity-80',
        className
      )}
      style={style}
      {...props}
    >
      {children}
    </button>
  )
}
