import React from 'react'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function Input({ className, style, ...props }) {
  return (
    <input
      className={cn(
        'flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors',
        'placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-400',
        className
      )}
      style={style}
      {...props}
    />
  )
}
