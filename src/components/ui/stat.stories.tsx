import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { CalendarDays, TriangleAlert, Wrench } from "lucide-react"
import { Badge } from "./badge"
import { Progress } from "./progress"
import { Stat, StatDescription, StatLabel, StatValue } from "./stat"

const meta = {
  title: "Components/Stat",
  component: Stat,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "A tile for one key figure, e.g. on a dashboard. KrabeUI-only -- shadcn has no equivalent. Composed like `Card`: `Stat` is the surface, the parts go inside.",
          "",
          "- `StatLabel` is the small muted caption; an icon (SVG) inside is sized `size-4`.",
          "- `StatValue` is the large figure, always in the foreground colour. Do not colour the number for a status: show it with a `Badge`, an icon or the description, so it does not rely on colour alone.",
          "- `StatDescription` is the muted extra line. A `<span>` inside the value (e.g. `/ 20`) can be styled by the caller, e.g. `text-muted-foreground`.",
          "- `asChild` renders the child, e.g. an `<a>` or a router `Link`, as the whole tile. Only then it gets the hover background and the focus ring. Use a link only when the tile leads somewhere.",
          "- A `Progress` fits inside as the last part of the tile.",
          "",
          "```tsx",
          'import { Stat, StatLabel, StatValue, StatDescription } from "krabeui/stat"',
          "```",
        ].join("\n"),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Stat>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Stat {...args}>
      <StatLabel>Open defects</StatLabel>
      <StatValue>2</StatValue>
    </Stat>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Open defects")).toBeInTheDocument()
    await expect(canvas.getByText("2")).toBeInTheDocument()
  },
}

export const WithIconAndDescription: Story = {
  render: (args) => (
    <Stat {...args}>
      <StatLabel>
        <Wrench />
        Open defects
      </StatLabel>
      <StatValue>2</StatValue>
      <StatDescription>Last one reported yesterday</StatDescription>
    </Stat>
  ),
}

export const WithBadge: Story = {
  render: (args) => (
    <Stat {...args}>
      <StatLabel>
        <TriangleAlert />
        Licence
      </StatLabel>
      <StatValue>Expired</StatValue>
      <div>
        <Badge variant="destructive">Renew now</Badge>
      </div>
    </Stat>
  ),
}

export const WithProgress: Story = {
  render: (args) => (
    <Stat {...args}>
      <StatLabel>Penalty points</StatLabel>
      <StatValue>
        6{" "}
        <span className="text-base font-normal text-muted-foreground">/ 20</span>
      </StatValue>
      <Progress value={6} max={20} aria-label="Penalty points" className="my-1" />
      <StatDescription>14 points until suspension</StatDescription>
    </Stat>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole("progressbar", { name: "Penalty points" })
    ).toHaveAttribute("aria-valuenow", "6")
  },
}

export const AsLink: Story = {
  render: (args) => (
    <Stat {...args} asChild>
      <a href="#next-event">
        <StatLabel>
          <CalendarDays />
          Next event
        </StatLabel>
        <StatValue>Sun 03.05.</StatValue>
        <StatDescription>Solla</StatDescription>
      </a>
    </Stat>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("link", { name: /Next event/ })).toHaveAttribute(
      "href",
      "#next-event"
    )
  },
}

export const KpiRow: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-4xl">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat {...args}>
        <StatLabel>Penalty points</StatLabel>
        <StatValue>
          6{" "}
          <span className="text-base font-normal text-muted-foreground">/ 20</span>
        </StatValue>
        <Progress value={6} max={20} aria-label="Penalty points" className="my-1" />
        <StatDescription>14 points until suspension</StatDescription>
      </Stat>
      <Stat {...args}>
        <StatLabel>
          <Wrench />
          Open defects
        </StatLabel>
        <StatValue>2</StatValue>
        <StatDescription>1 due this week</StatDescription>
      </Stat>
      <Stat {...args}>
        <StatLabel>Entries</StatLabel>
        <StatValue>5</StatValue>
        <StatDescription>3 confirmed</StatDescription>
      </Stat>
      <Stat {...args} asChild>
        <a href="#next-event">
          <StatLabel>
            <CalendarDays />
            Next event
          </StatLabel>
          <StatValue>Sun 03.05.</StatValue>
          <StatDescription>Solla</StatDescription>
        </a>
      </Stat>
    </div>
  ),
}
