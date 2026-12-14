import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./combobox"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./dialog"

const frameworks = ["React", "Vue", "Svelte", "Solid", "Angular", "Ember"]

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "A searchable dropdown for choosing a value from a filtered list, built on Base UI `Combobox`.",
          "```tsx",
          'import { Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem } from "krabeui/combobox"',
          "```",
        ].join("\n"),
      },
    },
  },
} satisfies Meta<typeof Combobox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <>
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="Pick a framework" showClear className="w-64" />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </>
  ),
}

const clubs = Array.from({ length: 30 }, (_, index) => `Club ${index + 1}`)

/** Inside a modal dialog the list can still be clicked and scrolled. */
export const InDialog: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger>Open dialog</DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>Pick a club</DialogTitle>
        <Combobox items={clubs}>
          <ComboboxInput placeholder="Pick a club" className="w-full" />
          <ComboboxContent>
            <ComboboxEmpty>No club found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(body.getByRole("button", { name: "Open dialog" }))
    const input = await body.findByPlaceholderText("Pick a club")
    await userEvent.click(input)
    const option = await body.findByRole("option", { name: "Club 2" })

    const wheel = new WheelEvent("wheel", { deltaY: 100, bubbles: true, cancelable: true })
    option.dispatchEvent(wheel)
    await expect(wheel.defaultPrevented).toBe(false)

    // `userEvent` refuses to click an element without pointer events.
    await waitFor(() => userEvent.click(option))
    await expect(input).toHaveValue("Club 2")
  },
}
