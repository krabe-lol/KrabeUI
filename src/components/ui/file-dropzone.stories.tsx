import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { FilePlus2 } from "lucide-react"
import { expect, fn, userEvent, waitFor, within } from "storybook/test"
import { FileDropzone } from "./file-dropzone"

const meta = {
  title: "Components/File Dropzone",
  component: FileDropzone,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "An area to upload files by drag and drop or by click (KrabeUI's own, shadcn has none). It is a `<label>` around a real, visually hidden `<input type=\"file\">`: click, Enter and Space open the file dialog, the label text plus `description` is the accessible name, and the focus ring is drawn around the whole area.",
          "`onFiles` gets the chosen or dropped files, never an empty list. Without `multiple` only the first dropped file is passed on. **Files are not filtered by `accept`**: it only narrows the file dialog, a dropped file can be anything, so check the type in the caller.",
          "While files are dragged over the area (only real files, not text) it sets `data-dragging` and is highlighted. `disabled` and `loading` take no files and look dimmed; `loading` shows a spinner instead of the icon and sets `aria-busy`. `id`, `name`, `required` and `aria-*` go to the `<input>`, `className` sizes the whole area.",
          "```tsx",
          'import { FileDropzone } from "krabeui/file-dropzone"',
          "```",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    multiple: { control: "boolean" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    accept: { control: "text" },
  },
  args: {
    onFiles: fn(),
    multiple: false,
    disabled: false,
    loading: false,
  },
} satisfies Meta<typeof FileDropzone>

export default meta

type Story = StoryObj<typeof meta>

function zoneOf(canvasElement: HTMLElement) {
  return canvasElement.querySelector<HTMLElement>("[data-slot=file-dropzone]")!
}

// `fireEvent` would drop the files of a real `DataTransfer`, so dispatch a real `DragEvent`.
function drag(
  target: Element,
  type: "dragenter" | "dragleave" | "drop",
  dataTransfer: DataTransfer
) {
  target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }))
}

function transferOf(files: File[]) {
  const dataTransfer = new DataTransfer()
  files.forEach((file) => dataTransfer.items.add(file))
  return dataTransfer
}

export const Default: Story = {
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByLabelText(/Drop files here or click to browse/)
    const file = new File(["hello"], "hello.pdf", { type: "application/pdf" })
    await userEvent.upload(input, file)
    await expect(args.onFiles).toHaveBeenCalledTimes(1)
    await expect(args.onFiles).toHaveBeenCalledWith([file])
    // Reset, so the same file can be chosen again.
    await expect(input).toHaveValue("")
  },
}

function DropzoneWithList(props: React.ComponentProps<typeof FileDropzone>) {
  const [names, setNames] = useState<string[]>([])
  return (
    <div className="flex w-72 flex-col gap-3">
      <FileDropzone
        {...props}
        onFiles={(files) => {
          props.onFiles(files)
          setNames((previous) => [...previous, ...files.map((file) => file.name)])
        }}
      />
      <ul aria-label="Chosen files" className="flex list-disc flex-col gap-1 pl-5 text-sm">
        {names.map((name, index) => (
          <li key={`${name}-${index}`}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export const Multiple: Story = {
  args: {
    multiple: true,
    description: "PDF or images, up to 10 MB each",
    accept: "application/pdf,image/*",
  },
  render: (args) => <DropzoneWithList {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText(/Drop files here or click to browse/)
    const files = [
      new File(["a"], "invitation.pdf", { type: "application/pdf" }),
      new File(["b"], "track-map.png", { type: "image/png" }),
    ]
    await userEvent.upload(input, files)
    await expect(args.onFiles).toHaveBeenCalledWith(files)
    const list = canvas.getByRole("list", { name: "Chosen files" })
    await expect(within(list).getAllByRole("listitem")).toHaveLength(2)
    await expect(within(list).getByText("track-map.png")).toBeVisible()
  },
}

export const WithDescription: Story = {
  args: {
    label: "Upload a document",
    description: "PDF, JPG or PNG, up to 10 MB",
    accept: "application/pdf,image/jpeg,image/png",
  },
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement }) => {
    // Label and description together are the accessible name.
    const input = within(canvasElement).getByLabelText(/Upload a document/)
    await expect(input).toHaveAccessibleName("Upload a document PDF, JPG or PNG, up to 10 MB")
    await expect(input).toHaveAttribute("accept", "application/pdf,image/jpeg,image/png")
  },
}

export const Dropping: Story = {
  args: { multiple: true },
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement, args }) => {
    const zone = zoneOf(canvasElement)
    const label = zone.querySelector("[data-slot=file-dropzone-label]")!
    const files = [new File(["a"], "a.pdf"), new File(["b"], "b.pdf")]
    const dataTransfer = transferOf(files)

    // Moving over a child element must not make the highlight flicker.
    drag(zone, "dragenter", dataTransfer)
    await waitFor(() => expect(zone).toHaveAttribute("data-dragging"))
    drag(label, "dragenter", dataTransfer)
    drag(zone, "dragleave", dataTransfer)
    await waitFor(() => expect(zone).toHaveAttribute("data-dragging"))
    drag(label, "dragleave", dataTransfer)
    await waitFor(() => expect(zone).not.toHaveAttribute("data-dragging"))

    drag(zone, "dragenter", dataTransfer)
    drag(zone, "drop", dataTransfer)
    await waitFor(() => expect(zone).not.toHaveAttribute("data-dragging"))
    await expect(args.onFiles).toHaveBeenCalledWith(files)
  },
}

export const DroppingOneFile: Story = {
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement, args }) => {
    const files = [new File(["a"], "a.pdf"), new File(["b"], "b.pdf")]
    drag(zoneOf(canvasElement), "drop", transferOf(files))
    // Without `multiple` only the first file is passed on.
    await expect(args.onFiles).toHaveBeenCalledWith([files[0]])
  },
}

export const Disabled: Story = {
  args: { disabled: true, description: "Uploads are closed" },
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement, args }) => {
    const zone = zoneOf(canvasElement)
    const input = within(canvasElement).getByLabelText(/Drop files here or click to browse/)
    await expect(input).toBeDisabled()
    const dataTransfer = transferOf([new File(["a"], "a.pdf")])
    drag(zone, "dragenter", dataTransfer)
    await waitFor(() => expect(zone).not.toHaveAttribute("data-dragging"))
    drag(zone, "drop", dataTransfer)
    await expect(args.onFiles).not.toHaveBeenCalled()
  },
}

export const Loading: Story = {
  args: { loading: true, label: "Uploading ...", description: "Please wait" },
  render: (args) => <FileDropzone {...args} className="w-72" />,
  play: async ({ canvasElement, args }) => {
    const zone = zoneOf(canvasElement)
    await expect(zone).toHaveAttribute("aria-busy", "true")
    await expect(zone.querySelector("[data-slot=spinner]")).not.toBeNull()
    drag(zone, "drop", transferOf([new File(["a"], "a.pdf")]))
    await expect(args.onFiles).not.toHaveBeenCalled()
  },
}

export const CustomIconAndContent: Story = {
  args: {
    icon: <FilePlus2 />,
    label: (
      <>
        Add a <span className="underline">document</span>
      </>
    ),
    description: "Drag it here",
    className: "w-72",
  },
}

export const NarrowSidebar: Story = {
  args: {
    multiple: true,
    accept: "application/pdf,image/*",
    label: "Upload document",
    description: "PDF or image",
  },
  render: (args) => (
    <div className="w-56 rounded-lg border p-3">
      <FileDropzone {...args} />
    </div>
  ),
}
