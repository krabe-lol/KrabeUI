import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { CalendarIcon, EllipsisIcon, HomeIcon, ReceiptIcon, UsersIcon } from "lucide-react"
import { BottomNav, BottomNavItem } from "./bottom-nav"

const meta = {
  title: "Components/Bottom Nav",
  component: BottomNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "The app's main menu as a bar at the bottom of a phone screen. KrabeUI-only -- shadcn has no equivalent.",
          "",
          "- `BottomNav` is a `<nav>` fixed to the bottom edge (`h-16` plus the device's safe area); `aria-label` is required. Hide it on wide screens with `className`, e.g. `md:hidden`, and leave room at the bottom of the page (e.g. `pb-20 md:pb-12`).",
          '- `BottomNavItem` is a link (`<a>`): an icon above a short label. `active` marks the current page (`aria-current="page"`, primary color). All entries share the width equally; the label (the last `<span>`) is cut off when it is too long.',
          "- `asChild` renders the child instead, e.g. a router `Link`, or a `<button>` for an entry like \"More\" that opens a `Sheet` with the remaining pages.",
          "- Up to five entries fit a phone. With more pages, show four and put the rest behind \"More\".",
          "",
          "```tsx",
          'import { BottomNav, BottomNavItem } from "krabeui/bottom-nav"',
          "```",
        ].join("\n"),
      },
    },
  },
  args: { "aria-label": "Main menu" },
} satisfies Meta<typeof BottomNav>

export default meta

type Story = StoryObj<typeof meta>

const pages = [
  { key: "home", label: "Home", icon: HomeIcon },
  { key: "events", label: "Events", icon: CalendarIcon },
  { key: "members", label: "Members", icon: UsersIcon },
  { key: "payments", label: "Open payments", icon: ReceiptIcon },
]

// The bar is fixed; the frame gives the story a phone-sized area.
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-[420px] max-w-[390px] overflow-hidden border [transform:translateZ(0)]">
      <div className="p-4 text-sm text-muted-foreground">The content of the current page.</div>
      {children}
    </div>
  )
}

export const Default: Story = {
  render: (args) => (
    <Phone>
      <BottomNav {...args}>
        {pages.map(({ key, label, icon: Icon }) => (
          <BottomNavItem key={key} href={`#${key}`} active={key === "events"}>
            <Icon aria-hidden />
            <span>{label}</span>
          </BottomNavItem>
        ))}
      </BottomNav>
    </Phone>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("navigation", { name: "Main menu" })).toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page")
    await expect(canvas.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current")
  },
}

export const WithMoreButton: Story = {
  render: (args) => (
    <Phone>
      <BottomNav {...args}>
        {pages.map(({ key, label, icon: Icon }) => (
          <BottomNavItem key={key} href={`#${key}`} active={key === "home"}>
            <Icon aria-hidden />
            <span>{label}</span>
          </BottomNavItem>
        ))}
        <BottomNavItem asChild>
          <button type="button">
            <EllipsisIcon aria-hidden />
            <span>More</span>
          </button>
        </BottomNavItem>
      </BottomNav>
    </Phone>
  ),
}

export const WithNotificationDot: Story = {
  render: (args) => (
    <Phone>
      <BottomNav {...args}>
        {pages.map(({ key, label, icon: Icon }) => (
          <BottomNavItem key={key} href={`#${key}`} active={key === "home"}>
            <span className="relative">
              <Icon aria-hidden />
              {key === "payments" && (
                <span aria-hidden className="absolute -top-0.5 -right-1 size-2 rounded-full bg-destructive" />
              )}
            </span>
            <span>{label}</span>
          </BottomNavItem>
        ))}
      </BottomNav>
    </Phone>
  ),
}
