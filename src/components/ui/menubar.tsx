"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { Check, ChevronRight, Circle } from "lucide-react"

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup {...props} />
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ style, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    style={{
      display: 'flex',
      height: '2.5rem',
      alignItems: 'center',
      gap: '0.25rem',
      borderRadius: '0.375rem',
      border: '1px solid hsl(var(--border))',
      backgroundColor: 'hsl(var(--background))',
      padding: '0.25rem',
      ...style
    }}
    {...props}
  />
))
Menubar.displayName = MenubarPrimitive.Root.displayName

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ style, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    style={{
      display: 'flex',
      cursor: 'default',
      userSelect: 'none',
      alignItems: 'center',
      borderRadius: '0.25rem',
      padding: '0.75rem 0.375rem',
      fontSize: '0.875rem',
      fontWeight: 500,
      outline: 'none',
      ...style
    }}
    {...props}
  />
))
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ style, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    style={{
      display: 'flex',
      cursor: 'default',
      userSelect: 'none',
      alignItems: 'center',
      borderRadius: '0.25rem',
      padding: '0.5rem',
      fontSize: '0.875rem',
      outline: 'none',
      paddingLeft: inset ? '2rem': '0.5rem',
      ...style
    }}
    {...props}
  >
    {children}
    <ChevronRight style={{ marginLeft: 'auto', height: '1rem', width: '1rem' }} />
  </MenubarPrimitive.SubTrigger>
))
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ style, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    style={{
      zIndex: 50,
      minWidth: '8rem',
      overflow: 'hidden',
      borderRadius: '0.375rem',
      border: '1px solid hsl(var(--border))',
      backgroundColor: 'hsl(var(--popover))',
      padding: '0.25rem',
      color: 'hsl(var(--popover-foreground))',
      ...style
    }}
    {...props}
  />
))
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(
  (
    { style, align = "start", alignOffset = -4, sideOffset = 8, ...props },
    ref
  ) => (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={ref}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        style={{
          zIndex: 50,
          minWidth: '12rem',
          overflow: 'hidden',
          borderRadius: '0.375rem',
          border: '1px solid hsl(var(--border))',
          backgroundColor: 'hsl(var(--popover))',
          padding: '0.25rem',
          color: 'hsl(var(--popover-foreground))',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          ...style
        }}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
)
MenubarContent.displayName = MenubarPrimitive.Content.displayName

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean
  }
>(({ style, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    style={{
      position: 'relative',
      display: 'flex',
      cursor: 'default',
      userSelect: 'none',
      alignItems: 'center',
      borderRadius: '0.25rem',
      padding: '0.5rem',
      fontSize: '0.875rem',
      outline: 'none',
      paddingLeft: inset ? '2rem' : '0.5rem',
      ...style
    }}
    {...props}
  />
))
MenubarItem.displayName = MenubarPrimitive.Item.displayName

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ style, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    style={{
      position: 'relative',
      display: 'flex',
      cursor: 'default',
      userSelect: 'none',
      alignItems: 'center',
      borderRadius: '0.25rem',
      padding: '0.375rem 0.5rem 0.375rem 2rem',
      fontSize: '0.875rem',
      outline: 'none',
      ...style
    }}
    checked={checked}
    {...props}
  >
    <span style={{ position: 'absolute', left: '0.5rem', display: 'flex', height: '0.875rem', width: '0.875rem', alignItems: 'center', justifyContent: 'center' }}>
      <MenubarPrimitive.ItemIndicator>
        <Check style={{ height: '1rem', width: '1rem' }} />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
))
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ style, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    style={{
      position: 'relative',
      display: 'flex',
      cursor: 'default',
      userSelect: 'none',
      alignItems: 'center',
      borderRadius: '0.25rem',
      padding: '0.375rem 0.5rem 0.375rem 2rem',
      fontSize: '0.875rem',
      outline: 'none',
      ...style
    }}
    {...props}
  >
    <span style={{ position: 'absolute', left: '0.5rem', display: 'flex', height: '0.875rem', width: '0.875rem', alignItems: 'center', justifyContent: 'center' }}>
      <MenubarPrimitive.ItemIndicator>
        <Circle style={{ height: '0.5rem', width: '0.5rem', fill: 'currentColor' }} />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
))
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean
  }
>(({ style, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    style={{ padding: '0.5rem', fontSize: '0.875rem', fontWeight: 600, paddingLeft: inset ? '2rem' : '0.5rem', ...style }}
    {...props}
  />
))
MenubarLabel.displayName = MenubarPrimitive.Label.displayName

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ style, ...props }, ref) => (
  <MenubarPrimitive.Separator
    ref={ref}
    style={{ margin: '0.25rem -0.25rem', height: '1px', backgroundColor: 'hsl(var(--muted))', ...style }}
    {...props}
  />
))
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName

const MenubarShortcut = ({
  style,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      style={{ marginLeft: 'auto', fontSize: '0.75rem', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))', ...style }}
      {...props}
    />
  )
}
MenubarShortcut.displayname = "MenubarShortcut"

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
}
