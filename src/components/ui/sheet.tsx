"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ style, ...props }, ref) => (
  <SheetPrimitive.Overlay
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: 50,
      backgroundColor: 'rgba(0,0,0,0.8)',
      ...style
    }}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content> {
  side?: "top" | "bottom" | "left" | "right"
}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", style, children, ...props }, ref) => {
  const sideStyles: Record<NonNullable<SheetContentProps['side']>, React.CSSProperties> = {
    top: { top: 0, right: 0, left: 0, borderBottom: '1px solid hsl(var(--border))' },
    bottom: { bottom: 0, right: 0, left: 0, borderTop: '1px solid hsl(var(--border))' },
    left: { left: 0, top: 0, bottom: 0, height: '100%', width: '75%', borderRight: '1px solid hsl(var(--border))' },
    right: { right: 0, top: 0, bottom: 0, height: '100%', width: '75%', borderLeft: '1px solid hsl(var(--border))' },
  };

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        ref={ref}
        style={{
          position: 'fixed',
          zIndex: 50,
          gap: '1rem',
          backgroundColor: 'hsl(var(--background))',
          padding: '1.5rem',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          ...sideStyles[side],
          ...style
        }}
        {...props}
      >
        {children}
        <SheetPrimitive.Close style={{position: 'absolute', right: '1rem', top: '1rem', borderRadius: '0.25rem', opacity: 0.7, transition: 'opacity'}}>
          <X style={{ height: '1rem', width: '1rem' }} />
          <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', borderWidth: 0 }}>Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  );
});
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'center', ...style }}
    {...props}
  />
)
SheetHeader.displayName = "SheetHeader"

const SheetFooter = ({
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    style={{ display: 'flex', flexDirection: 'column-reverse', ...style }}
    {...props}
  />
)
SheetFooter.displayName = "SheetFooter"

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ style, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    style={{ fontSize: '1.125rem', fontWeight: 600, color: 'hsl(var(--foreground))', ...style }}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ style, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))', ...style }}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
