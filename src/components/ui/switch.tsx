"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ style, ...props }, ref) => (
  <SwitchPrimitives.Root
    style={{
      display: 'inline-flex',
      height: '1.5rem',
      width: '2.75rem',
      flexShrink: 0,
      cursor: 'pointer',
      alignItems: 'center',
      borderRadius: '9999px',
      border: '2px solid transparent',
      transition: 'colors',
      ...style
    }}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      style={{
        pointerEvents: 'none',
        display: 'block',
        height: '1.25rem',
        width: '1.25rem',
        borderRadius: '9999px',
        backgroundColor: 'hsl(var(--background))',
        boxShadow: '0 2px 4px 0 rgba(0,0,0,0.1)',
        transition: 'transform',
      }}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
