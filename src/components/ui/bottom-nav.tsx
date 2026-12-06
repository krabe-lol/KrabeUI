import * as React from "react"
import { Slot } from "radix-ui"
import { cn } from "cn"

// KrabeUI's own bottom navigation (shadcn has no equivalent): the app's main
// menu as a bar at the bottom of a phone screen, each entry an icon with a
// short label. A real navigation: every entry is a link with its own address,
// the current one has `aria-current="page"`. Fixed to the bottom edge; hide it
// on wide screens with `className` (e.g. `md:hidden`) and give the page room
// at the bottom (the bar is `h-16` plus the safe area of the device).

type BottomNavProps = Omit<React.ComponentProps<"nav">, "aria-label"> & {
  /** Name of the navigation for screen readers, e.g. "Main menu". Required. */
  "aria-label": string
}

function BottomNav({ className, children, ...props }: BottomNavProps) {
  return (
    <nav
      data-slot="bottom-nav"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)]",
        className
      )}
      {...props}
    >
      <ul className="flex h-16 items-stretch">{children}</ul>
    </nav>
  )
}

type BottomNavItemProps = React.ComponentProps<"a"> & {
  /** Render the child (e.g. a router `Link` or a `<button>`) instead of an `<a>`. */
  asChild?: boolean
  /** The current page: sets `aria-current="page"` and the highlighted look. */
  active?: boolean
}

function BottomNavItem({
  asChild,
  active = false,
  className,
  ...props
}: BottomNavItemProps) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <li data-slot="bottom-nav-item" className="flex min-w-0 flex-1">
      <Comp
        data-slot="bottom-nav-link"
        data-active={active ? "" : undefined}
        aria-current={active ? "page" : undefined}
        className={cn(
          // Icon above the label; a long label (the last `<span>`) is cut off instead of widening
          // the entry, so all entries keep the same width.
          "relative flex w-full min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-[current=page]:text-primary [&>span:last-child]:max-w-full [&>span:last-child]:truncate [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
          className
        )}
        {...props}
      />
    </li>
  )
}

export { BottomNav, BottomNavItem }
