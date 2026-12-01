"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Progress as ProgressPrimitive } from "radix-ui"

// The track is a lighter step of the indicator colour, so the state can be
// read from the whole bar, not only from the filled part.
const progressVariants = cva(
  "relative h-2 w-full overflow-hidden rounded-full",
  {
    variants: {
      variant: {
        default: "bg-primary/20",
        success: "bg-success/20",
        destructive: "bg-destructive/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const progressIndicatorVariants = cva(
  "h-full transition-all data-[state=indeterminate]:w-1/3 data-[state=indeterminate]:animate-pulse motion-reduce:animate-none motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-primary",
        success: "bg-success",
        destructive: "bg-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Progress({
  className,
  variant = "default",
  value,
  max = 100,
  ...props
}: Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, "value"> &
  VariantProps<typeof progressVariants> & {
    /** Current value from 0 to `max`; `null` or `undefined` is indeterminate. */
    value?: number | null
  }) {
  // Radix logs an error for values outside 0..max, so clamp before passing on.
  const clamped =
    value == null || Number.isNaN(value)
      ? null
      : Math.min(Math.max(value, 0), max)
  const percent =
    clamped == null || max <= 0 ? 0 : (clamped / max) * 100

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-variant={variant}
      value={clamped}
      max={max}
      className={cn(progressVariants({ variant }), className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        data-variant={variant}
        className={progressIndicatorVariants({ variant })}
        style={clamped == null ? undefined : { width: `${percent}%` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress, progressVariants }
