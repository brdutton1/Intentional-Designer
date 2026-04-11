import * as React from 'react'
import { cn } from '@/lib/utils'

/*
 * TID-tuned shadcn Input.
 * Sharp edges, no shadows. Border uses the --border CSS var (warm light
 * gray). Focus ring is rose gold via --ring.
 */
const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-12 w-full border border-input bg-background px-4 py-3 text-sm font-body text-foreground ring-offset-background placeholder:text-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'

export { Input }
