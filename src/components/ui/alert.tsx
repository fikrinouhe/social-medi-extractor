import * as React from "react"

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "destructive" }
>(({ variant = "default", style, ...props }, ref) => {
  const baseStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    borderRadius: '0.5rem',
    border: '1px solid hsl(var(--border))',
    padding: '1rem',
  };

  const variantStyles: React.CSSProperties =
    variant === 'destructive'
      ? {
          borderColor: 'hsl(var(--destructive) / 0.5)',
          color: 'hsl(var(--destructive))',
        }
      : {
          backgroundColor: 'hsl(var(--background))',
          color: 'hsl(var(--foreground))',
        };

  return (
    <div
      ref={ref}
      role="alert"
      style={{ ...baseStyle, ...variantStyles, ...style }}
      {...props}
    />
  );
});
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ style, ...props }, ref) => (
  <h5
    ref={ref}
    style={{ marginBottom: '0.5rem', fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.025em', ...style }}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ style, ...props }, ref) => (
  <div
    ref={ref}
    style={{ fontSize: '0.875rem', ...style }}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
