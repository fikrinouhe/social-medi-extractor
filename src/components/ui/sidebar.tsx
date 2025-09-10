"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { PanelLeft } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContext = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContext | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }
>(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const isMobile = useIsMobile()
    const [openMobile, setOpenMobile] = React.useState(false)

    // This is the internal state of the sidebar.
    // We use openProp and setOpenProp for control from outside the component.
    const [_open, _setOpen] = React.useState(defaultOpen)
    const open = openProp ?? _open
    const setOpen = React.useCallback(
      (value: boolean | ((value: boolean) => boolean)) => {
        const openState = typeof value === "function" ? value(open) : value
        if (setOpenProp) {
          setOpenProp(openState)
        } else {
          _setOpen(openState)
        }

        // This sets the cookie to keep the sidebar state.
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
      },
      [setOpenProp, open]
    )

    // Helper to toggle the sidebar.
    const toggleSidebar = React.useCallback(() => {
      return isMobile
        ? setOpenMobile((open) => !open)
        : setOpen((open) => !open)
    }, [isMobile, setOpen, setOpenMobile])

    // Adds a keyboard shortcut to toggle the sidebar.
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
          (event.metaKey || event.ctrlKey)
        ) {
          event.preventDefault()
          toggleSidebar()
        }
      }

      window.addEventListener("keydown", handleKeyDown)
      return () => window.removeEventListener("keydown", handleKeyDown)
    }, [toggleSidebar])

    // We add a state so that we can do data-state="expanded" or "collapsed".
    // This makes it easier to style the sidebar with Tailwind classes.
    const state = open ? "expanded" : "collapsed"

    const contextValue = React.useMemo<SidebarContext>(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
    )

    return (
      <SidebarContext.Provider value={contextValue}>
        <TooltipProvider delayDuration={0}>
          <div
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH,
                "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
                display: 'flex',
                minHeight: '100vh',
                width: '100%',
                ...style,
              } as React.CSSProperties
            }
            ref={ref}
            {...props}
          >
            {children}
          </div>
        </TooltipProvider>
      </SidebarContext.Provider>
    )
  }
)
SidebarProvider.displayName = "SidebarProvider"

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right"
    variant?: "sidebar" | "floating" | "inset"
    collapsible?: "offcanvas" | "icon" | "none"
  }
>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

    if (collapsible === "none") {
      return (
        <div
          style={{
            display: 'flex',
            height: '100%',
            width: 'var(--sidebar-width)',
            flexDirection: 'column',
            backgroundColor: 'hsl(var(--sidebar))',
            color: 'hsl(var(--sidebar-foreground))'
          }}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      )
    }

    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
          <SheetContent
            data-sidebar="sidebar"
            data-mobile="true"
            style={{
              width: 'var(--sidebar-width)',
              backgroundColor: 'hsl(var(--sidebar))',
              padding: 0,
              color: 'hsl(var(--sidebar-foreground))'
            }}
            side={side}
          >
            <div style={{ display: 'flex', height: '100%', width: '100%', flexDirection: 'column' }}>{children}</div>
          </SheetContent>
        </Sheet>
      )
    }

    return (
      <div
        ref={ref}
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
      >
        <div
          style={{
            transition: 'width 0.2s ease-linear',
            position: 'relative',
            height: '100vh',
            width: 'var(--sidebar-width)',
            backgroundColor: 'transparent'
          }}
        />
        <div
          style={{
            transition: 'left 0.2s ease-linear, right 0.2s ease-linear, width 0.2s ease-linear',
            position: 'fixed',
            top: 0,
            bottom: 0,
            zIndex: 10,
            display: 'none',
            height: '100vh',
            width: 'var(--sidebar-width)',
          }}
          {...props}
        >
          <div
            data-sidebar="sidebar"
            style={{
              display: 'flex',
              height: '100%',
              width: '100%',
              flexDirection: 'column',
              backgroundColor: 'hsl(var(--sidebar))'
            }}
          >
            {children}
          </div>
        </div>
      </div>
    )
  }
)
Sidebar.displayName = "Sidebar"

const SidebarTrigger = React.forwardRef<
  React.ElementRef<typeof Button>,
  React.ComponentProps<typeof Button>
>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      ref={ref}
      data-sidebar="trigger"
      variant="ghost"
      size="icon"
      style={{height: '1.75rem', width: '1.75rem'}}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeft />
      <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', borderWidth: 0 }}>Toggle Sidebar</span>
    </Button>
  )
})
SidebarTrigger.displayName = "SidebarTrigger"

const SidebarRail = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      ref={ref}
      data-sidebar="rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      {...props}
    />
  )
})
SidebarRail.displayName = "SidebarRail"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"main">
>(({ style, ...props }, ref) => {
  return (
    <main
      ref={ref}
      style={{
        position: 'relative',
        display: 'flex',
        minHeight: '100vh',
        flex: 1,
        flexDirection: 'column',
        backgroundColor: 'hsl(var(--background))',
        ...style
      }}
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"

const SidebarInput = React.forwardRef<
  React.ElementRef<typeof Input>,
  React.ComponentProps<typeof Input>
>(({ style, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      data-sidebar="input"
      style={{
        height: '2rem',
        width: '100%',
        backgroundColor: 'hsl(var(--background))',
        boxShadow: 'none',
        ...style
      }}
      {...props}
    />
  )
})
SidebarInput.displayName = "SidebarInput"

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="header"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.5rem', ...style }}
      {...props}
    />
  )
})
SidebarHeader.displayName = "SidebarHeader"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="footer"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.5rem', ...style }}
      {...props}
    />
  )
})
SidebarFooter.displayName = "SidebarFooter"

const SidebarSeparator = React.forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentProps<typeof Separator>
>(({ style, ...props }, ref) => {
  return (
    <Separator
      ref={ref}
      data-sidebar="separator"
      style={{ margin: '0 0.5rem', width: 'auto', backgroundColor: 'hsl(var(--sidebar-border))', ...style }}
      {...props}
    />
  )
})
SidebarSeparator.displayName = "SidebarSeparator"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      style={{
        display: 'flex',
        minHeight: 0,
        flex: 1,
        flexDirection: 'column',
        gap: '0.5rem',
        overflow: 'auto',
        ...style
      }}
      {...props}
    />
  )
})
SidebarContent.displayName = "SidebarContent"

const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      style={{ position: 'relative', display: 'flex', width: '100%', minWidth: 0, flexDirection: 'column', padding: '0.5rem', ...style }}
      {...props}
    />
  )
})
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { asChild?: boolean }
>(({ style, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-label"
      style={{
        transition: 'margin 0.2s ease-linear, opacity 0.2s ease-linear',
        display: 'flex',
        height: '2rem',
        flexShrink: 0,
        alignItems: 'center',
        borderRadius: '0.375rem',
        padding: '0 0.5rem',
        fontSize: '0.75rem',
        fontWeight: 500,
        color: 'rgba(var(--sidebar-foreground-rgb), 0.7)',
        outline: 'none',
        ...style
      }}
      {...props}
    />
  )
})
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & { asChild?: boolean }
>(({ style, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-action"
      style={{
        position: 'absolute',
        right: '0.75rem',
        top: '0.875rem',
        display: 'flex',
        aspectRatio: '1/1',
        width: '1.25rem',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.375rem',
        padding: 0,
        color: 'hsl(var(--sidebar-foreground))',
        outline: 'none',
        transition: 'transform',
        ...style
      }}
      {...props}
    />
  )
})
SidebarGroupAction.displayName = "SidebarGroupAction"

const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group-content"
    style={{ width: '100%', fontSize: '0.875rem', ...style }}
    {...props}
  />
))
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ style, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    style={{ display: 'flex', width: '100%', minWidth: 0, flexDirection: 'column', gap: '0.25rem', ...style }}
    {...props}
  />
))
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ style, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    style={{ position: 'relative', ...style }}
    {...props}
  />
))
SidebarMenuItem.displayName = "SidebarMenuItem"

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    isActive?: boolean
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
    variant?: "default" | "outline";
    size?: "default" | "sm" | "lg";
  }
>(
  (
    {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      tooltip,
      style,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const { isMobile, state } = useSidebar()

    const baseStyle : React.CSSProperties = {
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: '0.5rem',
        overflow: 'hidden',
        borderRadius: '0.375rem',
        padding: '0.5rem',
        textAlign: 'left',
        fontSize: '0.875rem',
        outline: 'none',
        transition: 'width, height, padding',
    }

    const button = (
      <Comp
        ref={ref}
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        style={{...baseStyle, ...style}}
        {...props}
      />
    )

    if (!tooltip) {
      return button
    }

    if (typeof tooltip === "string") {
      tooltip = {
        children: tooltip,
      }
    }

    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent
          side="right"
          align="center"
          hidden={state !== "collapsed" || isMobile}
          {...tooltip}
        />
      </Tooltip>
    )
  }
)
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    showOnHover?: boolean
  }
>(({ style, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      style={{
        position: 'absolute',
        right: '0.25rem',
        top: '0.375rem',
        display: 'flex',
        aspectRatio: '1/1',
        width: '1.25rem',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.375rem',
        padding: 0,
        color: 'hsl(var(--sidebar-foreground))',
        outline: 'none',
        transition: 'transform',
        ...style
      }}
      {...props}
    />
  )
})
SidebarMenuAction.displayName = "SidebarMenuAction"

const SidebarMenuBadge = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ style, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="menu-badge"
    style={{
      position: 'absolute',
      right: '0.25rem',
      display: 'flex',
      height: '1.25rem',
      minWidth: '1.25rem',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '0.375rem',
      padding: '0 0.25rem',
      fontSize: '0.75rem',
      fontWeight: 500,
      userSelect: 'none',
      pointerEvents: 'none',
      ...style
    }}
    {...props}
  />
))
SidebarMenuBadge.displayName = "SidebarMenuBadge"

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean
  }
>(({ style, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      style={{
        display: 'flex',
        gap: '0.5rem',
        alignItems: 'center',
        height: '2rem',
        borderRadius: '0.375rem',
        padding: '0 0.5rem',
        ...style
      }}
      {...props}
    >
      {showIcon && (
        <Skeleton
          style={{height: '1rem', width: '1rem', borderRadius: '0.375rem'}}
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        style={{height: '1rem', flex: 1, maxWidth: 'var(--skeleton-width)'}}
        data-sidebar="menu-skeleton-text"
      />
    </div>
  )
})
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton"

const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ style, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu-sub"
    style={{
      display: 'flex',
      minWidth: 0,
      flexDirection: 'column',
      gap: '0.25rem',
      borderLeft: '1px solid hsl(var(--sidebar-border))',
      margin: '0 0.875rem',
      padding: '0.125rem 0.625rem',
      transform: 'translateX(1px)',
      ...style
    }}
    {...props}
  />
))
SidebarMenuSub.displayName = "SidebarMenuSub"

const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ ...props }, ref) => <li ref={ref} {...props} />)
SidebarMenuSubItem.displayName = "SidebarMenuSubItem"

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean
    size?: "sm" | "md"
    isActive?: boolean
  }
>(({ asChild = false, size = "md", isActive, style, ...props }, ref) => {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      style={{
        display: 'flex',
        height: '1.75rem',
        minWidth: 0,
        alignItems: 'center',
        gap: '0.5rem',
        overflow: 'hidden',
        borderRadius: '0.375rem',
        padding: '0 0.5rem',
        color: 'hsl(var(--sidebar-foreground))',
        outline: 'none',
        transform: 'translateX(-1px)',
        ...(size === 'sm' && { fontSize: '0.75rem' }),
        ...(size === 'md' && { fontSize: '0.875rem' }),
        ...style
      }}
      {...props}
    />
  )
})
SidebarMenuSubButton.displayName = "SidebarMenuSubButton"

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
