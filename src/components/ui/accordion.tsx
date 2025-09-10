"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ style, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    style={{ borderBottom: '1px solid hsl(var(--border))', ...style }}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ style, children, ...props }, ref) => (
  <AccordionPrimitive.Header style={{ display: 'flex' }}>
    <AccordionPrimitive.Trigger
      ref={ref}
      style={{
        display: 'flex',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 0',
        fontWeight: 500,
        transition: 'all',
        ...style
      }}
      {...props}
    >
      {children}
      <ChevronDown style={{ height: '1rem', width: '1rem', flexShrink: 0, transition: 'transform 0.2s' }} />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ style, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    style={{ overflow: 'hidden', fontSize: '0.875rem', transition: 'all', ...style }}
    {...props}
  >
    <div style={{ paddingBottom: '1rem', paddingTop: 0 }}>{children}</div>
  </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
