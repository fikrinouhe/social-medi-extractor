"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ style, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    style={{
        height: '1rem',
        width: '1rem',
        flexShrink: 0,
        borderRadius: '0.125rem',
        border: '1px solid hsl(var(--primary))',
        ...style
    }}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      style={{display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'currentColor'}}
    >
      <Check style={{ height: '1rem', width: '1rem' }} />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
