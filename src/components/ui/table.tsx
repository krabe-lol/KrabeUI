import * as React from "react"
import { cn } from "cn"
import { ChevronRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

// Cards (KrabeUI's own): with `cards`, the table turns into a list of cards
// below `md` (768px). The head row is hidden, every row is a card and every
// cell a line in it, captioned with its `label` (the column name). A cell with
// `cardRole="title"` is the card's heading, `"actions"` its button row at the
// bottom, `"hidden"` is left out of the card. Empty cells are left out too.
// The `cards` styles reach every table inside a cards table, so do not nest a
// normal table in one.

type TableProps = React.ComponentProps<"table"> & {
  /** Below `md` (768px), show every row as a card instead of a table row. */
  cards?: boolean
}

function Table({ className, cards = false, ...props }: TableProps) {
  return (
    <div
      data-slot="table-container"
      data-cards={cards ? "" : undefined}
      className="group/table relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-sm group-data-cards/table:max-md:block",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b group-data-cards/table:max-md:hidden",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_tr:last-child]:border-0 group-data-cards/table:max-md:flex group-data-cards/table:max-md:flex-col group-data-cards/table:max-md:gap-3",
        className
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0 group-data-cards/table:max-md:mt-3 group-data-cards/table:max-md:block group-data-cards/table:max-md:rounded-lg group-data-cards/table:max-md:border-t-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        // A card: the outline is a ring, because the body removes the border
        // of the last row. It is drawn inside, because the container scrolls
        // and would cut off a ring around the card.
        "group-data-cards/table:max-md:flex group-data-cards/table:max-md:flex-col group-data-cards/table:max-md:gap-1 group-data-cards/table:max-md:rounded-lg group-data-cards/table:max-md:border-0 group-data-cards/table:max-md:p-3 group-data-cards/table:max-md:ring-1 group-data-cards/table:max-md:ring-border group-data-cards/table:max-md:ring-inset",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

type TableCellProps = React.ComponentProps<"td"> & {
  /** Caption of the cell in a card (`<Table cards>`), usually the column name. */
  label?: string
  /** Place of the cell in a card: heading, button row, or left out. */
  cardRole?: "title" | "actions" | "hidden"
}

const cardCell =
  "group-data-cards/table:max-md:flex group-data-cards/table:max-md:min-w-0 group-data-cards/table:max-md:items-baseline group-data-cards/table:max-md:justify-between group-data-cards/table:max-md:gap-4 group-data-cards/table:max-md:p-0 group-data-cards/table:max-md:text-right group-data-cards/table:max-md:whitespace-normal group-data-cards/table:max-md:empty:hidden group-data-cards/table:max-md:data-label:before:shrink-0 group-data-cards/table:max-md:data-label:before:text-left group-data-cards/table:max-md:data-label:before:text-muted-foreground group-data-cards/table:max-md:data-label:before:content-[attr(data-label)]"

const cardRoles = {
  title:
    "group-data-cards/table:max-md:justify-start group-data-cards/table:max-md:text-left group-data-cards/table:max-md:text-base group-data-cards/table:max-md:font-semibold group-data-cards/table:max-md:before:hidden",
  actions:
    "group-data-cards/table:max-md:mt-1 group-data-cards/table:max-md:justify-end group-data-cards/table:max-md:border-t group-data-cards/table:max-md:pt-2 group-data-cards/table:max-md:before:hidden",
  hidden: "group-data-cards/table:max-md:hidden",
} as const

function TableCell({ className, label, cardRole, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      data-label={label}
      data-card-role={cardRole}
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        cardCell,
        cardRole && cardRoles[cardRole],
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

// Expandable rows (KrabeUI's own, shadcn has no equivalent): a normal row plus,
// while open, a detail row spanning all columns. Place <TableExpandTrigger> in
// any cell of the row.

type TableExpandableRowContextValue = {
  open: boolean
  toggle: () => void
  detailId: string
}

const TableExpandableRowContext =
  React.createContext<TableExpandableRowContextValue | null>(null)

type TableExpandableRowProps = Omit<React.ComponentProps<"tr">, "defaultValue"> & {
  /** Content of the detail row, shown while open (e.g. a nested table). */
  detail: React.ReactNode
  /** Number of columns of the table; the detail cell spans all of them. */
  colSpan: number
  /** Open state (controlled). */
  open?: boolean
  /** Initially open (uncontrolled). */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Classes for the detail row. */
  detailClassName?: string
}

function TableExpandableRow({
  detail,
  colSpan,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  detailClassName,
  children,
  ...props
}: TableExpandableRowProps) {
  const [inner, setInner] = React.useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : inner
  const detailId = React.useId()

  const toggle = React.useCallback(() => {
    if (!controlled) setInner(!open)
    onOpenChange?.(!open)
  }, [controlled, open, onOpenChange])

  const context = React.useMemo(
    () => ({ open, toggle, detailId }),
    [open, toggle, detailId]
  )

  return (
    <TableExpandableRowContext.Provider value={context}>
      <TableRow
        data-slot="table-expandable-row"
        data-state={open ? "open" : "closed"}
        {...props}
      >
        {children}
      </TableRow>
      {open ? (
        <TableRow
          id={detailId}
          data-slot="table-expandable-detail"
          className={cn("bg-muted/30 hover:bg-muted/30", detailClassName)}
        >
          <TableCell colSpan={colSpan} className="p-4 whitespace-normal">
            {detail}
          </TableCell>
        </TableRow>
      ) : null}
    </TableExpandableRowContext.Provider>
  )
}

type TableExpandTriggerProps = Omit<
  React.ComponentProps<typeof Button>,
  "icon" | "onClick" | "children"
> & {
  /** Accessible name while closed. */
  expandLabel?: string
  /** Accessible name while open. */
  collapseLabel?: string
}

function TableExpandTrigger({
  expandLabel = "Expand details",
  collapseLabel = "Collapse details",
  variant = "ghost",
  size = "sm",
  className,
  ...props
}: TableExpandTriggerProps) {
  const context = React.useContext(TableExpandableRowContext)
  if (!context) {
    throw new Error("TableExpandTrigger must be used within <TableExpandableRow>")
  }
  const { open, toggle, detailId } = context

  return (
    <Button
      type="button"
      icon
      variant={variant}
      size={size}
      data-slot="table-expand-trigger"
      aria-expanded={open}
      aria-controls={open ? detailId : undefined}
      aria-label={open ? collapseLabel : expandLabel}
      onClick={toggle}
      className={className}
      {...props}
    >
      <ChevronRightIcon
        className={cn("transition-transform", open && "rotate-90")}
      />
    </Button>
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableExpandableRow,
  TableExpandTrigger,
}
