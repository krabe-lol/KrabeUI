import * as React from "react"
import { Slot } from "radix-ui"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

// KrabeUI's own side navigation (shadcn has no equivalent): a vertical menu of
// links, e.g. the sub-menu left of a page. A real navigation, not tabs: every
// entry is a link with its own address, the current one has
// `aria-current="page"`. Looks like vertical `Tabs` (`variant="line"`) and
// `MasterDetailList`: a divider towards the content, the current entry gets
// `bg-muted` and is rounded on the left only.
//
// With `mobileLabel`, the menu collapses below `md` (768px): a full-width
// button with the label (e.g. the current entry) opens the same entries in a
// sheet from the bottom, so the content keeps the whole width of a phone.

type SideNavProps = Omit<React.ComponentProps<"nav">, "aria-label"> & {
  /** Name of the navigation for screen readers, e.g. "Management". Required. */
  "aria-label": string
  /**
   * Below `md` (768px), show a button with this label (e.g. the current entry)
   * instead of the list; it opens the entries in a sheet from the bottom.
   * Without it the menu looks the same on every width.
   */
  mobileLabel?: React.ReactNode
}

function SideNav({ className, children, mobileLabel, ...props }: SideNavProps) {
  const collapsible = mobileLabel !== undefined && mobileLabel !== null
  const nav = (
    <nav
      data-slot="side-nav"
      className={cn(
        // The divider sits on the right; `self-stretch` makes it as tall as
        // the content next to it when the nav is a flex item.
        "w-fit shrink-0 self-stretch border-r",
        collapsible && "max-md:hidden",
        className
      )}
      {...props}
    >
      <ul className="flex flex-col items-stretch gap-1">{children}</ul>
    </nav>
  )
  if (!collapsible) return nav

  return (
    <>
      {nav}
      <SideNavSheet label={mobileLabel} name={props["aria-label"]}>
        {children}
      </SideNavSheet>
    </>
  )
}

type SideNavSheetProps = {
  label: React.ReactNode
  name: string
  children: React.ReactNode
}

// The collapsed menu below `md`: a button and a bottom sheet with the entries.
// Choosing an entry closes the sheet; the link itself does the navigation.
function SideNavSheet({ label, name, children }: SideNavSheetProps) {
  const [open, setOpen] = React.useState(false)

  const closeOnLink = (event: React.MouseEvent<HTMLElement>) => {
    const link = (event.target as Element).closest("a")
    if (link && !link.hasAttribute("aria-disabled")) setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          data-slot="side-nav-trigger"
          className="w-full justify-between md:hidden"
        >
          <span className="min-w-0 truncate">
            <span className="sr-only">{name}: </span>
            {label}
          </span>
          <ChevronDownIcon aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        aria-describedby={undefined}
        className="max-h-[85svh] pb-[env(safe-area-inset-bottom)]"
      >
        <SheetHeader>
          <SheetTitle>{name}</SheetTitle>
        </SheetHeader>
        <nav
          data-slot="side-nav"
          data-mobile=""
          aria-label={name}
          onClick={closeOnLink}
          // In the sheet there is no divider, so the entries are rounded on
          // both sides.
          className="overflow-y-auto px-4 pb-4 [&_[data-slot=side-nav-link]]:rounded-r-md"
        >
          <ul className="flex flex-col items-stretch gap-1">{children}</ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

type SideNavItemProps = React.ComponentProps<"a"> & {
  /** Render the child (e.g. a router `Link`) instead of an `<a>`. */
  asChild?: boolean
  /** The current page: sets `aria-current="page"` and the highlighted look. */
  active?: boolean
}

function SideNavItem({
  asChild,
  active = false,
  className,
  ...props
}: SideNavItemProps) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <li data-slot="side-nav-item" className="flex flex-col">
      <Comp
        data-slot="side-nav-link"
        data-active={active ? "" : undefined}
        aria-current={active ? "page" : undefined}
        className={cn(
          // Only the left corners are rounded: the current entry reaches the
          // divider, whatever --radius is.
          "relative flex w-full items-center justify-start gap-1.5 rounded-md rounded-r-none border border-transparent px-3 py-2 text-left text-sm font-medium text-foreground/60 transition-colors hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-[current=page]:bg-muted aria-[current=page]:text-foreground dark:text-muted-foreground dark:hover:text-foreground dark:aria-[current=page]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
        {...props}
      />
    </li>
  )
}

export { SideNav, SideNavItem }
