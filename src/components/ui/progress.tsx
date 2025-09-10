"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ style, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    style={{
      position: 'relative',
      height: '1rem',
      width: '100%',
      overflow: 'hidden',
      borderRadius: '9999px',
      backgroundColor: 'hsl(var(--secondary))',
      ...style
    }}
    {...props}
  >
    <ProgressPrimitive.Indicator
      style={{ height: '100%', width: '100%', flex: 1, backgroundColor: 'hsl(var(--primary))', transition: 'all', transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
