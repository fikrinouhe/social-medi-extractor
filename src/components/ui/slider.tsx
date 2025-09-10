"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        touchAction: 'none',
        userSelect: 'none',
        alignItems: 'center',
    }}
    {...props}
  >
    <SliderPrimitive.Track style={{position: 'relative', height: '0.5rem', width: '100%', flexGrow: 1, overflow: 'hidden', borderRadius: '9999px', backgroundColor: 'hsl(var(--secondary))'}}>
      <SliderPrimitive.Range style={{position: 'absolute', height: '100%', backgroundColor: 'hsl(var(--primary))'}} />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb style={{display: 'block', height: '1.25rem', width: '1.25rem', borderRadius: '9999px', border: '2px solid hsl(var(--primary))', backgroundColor: 'hsl(var(--background))', transition: 'colors'}} />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
