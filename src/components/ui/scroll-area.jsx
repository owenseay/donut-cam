import React from 'react'

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function ScrollArea({ className, style, children, ...props }) {
  return (
    <div
      className={cn('overflow-auto', className)}
      style={style}
      {...props}
    >
      {children}
    </div>
  )
}
