"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ style, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      style={{ display: 'grid', gap: '0.5rem', ...style }}
      {...props}
      ref={ref}
    />
  )
})
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ style, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      style={{
        aspectRatio: '1/1',
        height: '1rem',
        width: '1rem',
        borderRadius: '9999px',
        border: '1px solid hsl(var(--primary))',
        color: 'hsl(var(--primary))',
        ...style
      }}
      {...props}
    >
      <RadioGroupPrimitive.Indicator style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Circle style={{ height: '0.625rem', width: '0.625rem', fill: 'currentColor', color: 'currentColor' }} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
})
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem }
