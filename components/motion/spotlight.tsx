'use client'

import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Tracks the pointer so the `spotlight` utility in globals.css can paint a cursor-following glow.
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div onPointerMove={handlePointerMove} className={cn('spotlight group/spot', className)}>
      {children}
    </div>
  )
}
