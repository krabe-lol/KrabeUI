import * as React from "react"
import { cn } from "cn"
import { Slot } from "radix-ui"

// KrabeUI's own key-figure tile (shadcn has no equivalent), composed like
// `Card`: `Stat` is the surface, `StatLabel`, `StatValue` and
// `StatDescription` are the parts. The value is always in the foreground
// colour: a status is shown by the caller with a `Badge`, an icon or the
// description, never by colouring the number.

function Stat({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Render the child (e.g. a router `Link` or an `<a>`) as the tile. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="stat"
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-xl bg-card p-4 text-sm text-card-foreground ring-1 ring-foreground/10 outline-none",
        // Hover and focus look only when the whole tile is a link or button.
        "[a&]:transition-colors [a&]:hover:bg-muted/50 [a&]:focus-visible:ring-3 [a&]:focus-visible:ring-ring/50 [button&]:text-left [button&]:transition-colors [button&]:hover:bg-muted/50 [button&]:focus-visible:ring-3 [button&]:focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function StatLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-label"
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function StatValue({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-value"
      className={cn(
        "text-2xl leading-tight font-semibold text-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function StatDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Stat, StatLabel, StatValue, StatDescription }
