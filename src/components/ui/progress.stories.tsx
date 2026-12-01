import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { Label } from "./label"
import { Progress } from "./progress"

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "A bar that shows how far something has come, built on Radix `Progress`.",
          "",
          "- `value` is the current value from 0 to `max` (default 100); the width is `value / max`, clamped to 0 to 100 %. `null` (or no `value`) is indeterminate: a short pulsing bar.",
          '- `variant`: `"default"` (primary), `"success"` or `"destructive"`. The track is a lighter step of the same colour, so the state is readable across the whole bar.',
          "- No animation with `prefers-reduced-motion`.",
          '- Accessibility: Radix sets `role="progressbar"` and `aria-valuenow`/`aria-valuemin`/`aria-valuemax`. Always give a name with `aria-label` or `aria-labelledby`. The colour alone says nothing to a screen reader, so put the value in text next to the bar.',
          "```tsx",
          'import { Progress } from "krabeui/progress"',
          "```",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "destructive"],
    },
    value: { control: { type: "number", min: 0 } },
    max: { control: { type: "number", min: 1 } },
  },
  args: {
    value: 40,
    max: 100,
    variant: "default",
    "aria-label": "Upload progress",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bar = canvas.getByRole("progressbar", { name: "Upload progress" })
    await expect(bar).toHaveAttribute("aria-valuenow", "40")
    await expect(bar).toHaveAttribute("aria-valuemax", "100")
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress value={60} aria-label="Default" />
      <Progress value={100} variant="success" aria-label="Success" />
      <Progress value={85} variant="destructive" aria-label="Destructive" />
    </div>
  ),
}

// The width is value / max, not value / 100.
export const CustomMax: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between text-sm">
        <Label id="penalty-points">Penalty points</Label>
        <span className="text-muted-foreground tabular-nums">6 / 20</span>
      </div>
      <Progress value={6} max={20} aria-labelledby="penalty-points" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bar = canvas.getByRole("progressbar", { name: "Penalty points" })
    await expect(bar).toHaveAttribute("aria-valuenow", "6")
    await expect(bar).toHaveAttribute("aria-valuemax", "20")
    await expect(bar.firstElementChild).toHaveAttribute("style", "width: 30%;")
  },
}

export const EmptyAndFull: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress value={0} aria-label="Empty" />
      <Progress value={100} variant="success" aria-label="Full" />
      <Progress value={150} max={100} aria-label="Above max, clamped to full" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole("progressbar", { name: "Empty" }).firstElementChild
    ).toHaveAttribute("style", "width: 0%;")
    await expect(
      canvas.getByRole("progressbar", { name: "Full" }).firstElementChild
    ).toHaveAttribute("style", "width: 100%;")
    await expect(
      canvas.getByRole("progressbar", { name: /clamped/ }).firstElementChild
    ).toHaveAttribute("style", "width: 100%;")
  },
}

export const Indeterminate: Story = {
  args: { value: null, "aria-label": "Loading" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bar = canvas.getByRole("progressbar", { name: "Loading" })
    await expect(bar).not.toHaveAttribute("aria-valuenow")
    await expect(bar).toHaveAttribute("data-state", "indeterminate")
  },
}
