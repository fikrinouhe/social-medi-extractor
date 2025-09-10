import * as React from "react"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "secondary" | "destructive" | "outline";
  }

function Badge({ variant = "default", style, ...props }: BadgeProps) {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '9999px',
    border: '1px solid hsl(var(--border))',
    padding: '0.25rem 0.625rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    transition: 'colors',
  };

  const variantStyles: Record<NonNullable<BadgeProps['variant']>, React.CSSProperties> = {
    default: {
      borderColor: 'transparent',
      backgroundColor: 'hsl(var(--primary))',
      color: 'hsl(var(--primary-foreground))',
    },
    secondary: {
      borderColor: 'transparent',
      backgroundColor: 'hsl(var(--secondary))',
      color: 'hsl(var(--secondary-foreground))',
    },
    destructive: {
      borderColor: 'transparent',
      backgroundColor: 'hsl(var(--destructive))',
      color: 'hsl(var(--destructive-foreground))',
    },
    outline: {
      color: 'hsl(var(--foreground))',
    },
  };

  return (
    <div style={{ ...baseStyle, ...variantStyles[variant], ...style }} {...props} />
  )
}

export { Badge }
