import * as React from "react"
import { Upload } from "lucide-react"
import { cn } from "cn"

import { Spinner } from "@/components/ui/spinner"

// KrabeUI's own dropzone (shadcn has none): a dashed area to upload files by
// drag and drop or by click. It is a `<label>` around a real, visually hidden
// `<input type="file">`: the browser opens the file dialog on click, Enter and
// Space, the label text (plus description) is the accessible name, and the
// focus ring of the input is drawn on the whole area. Dropped files are
// handed to `onFiles` like chosen ones.

type FileDropzoneProps = Omit<
  React.ComponentProps<"input">,
  "type" | "className" | "children" | "onChange" | "value" | "defaultValue" | "checked" | "defaultChecked"
> & {
  /**
   * Called with the chosen or dropped files, never with an empty list.
   * Files are NOT filtered by `accept` (it only narrows the file dialog and
   * a dropped file can be anything): check the type in the caller. Without
   * `multiple` only the first dropped file is passed on.
   */
  onFiles: (files: File[]) => void
  /** Like `<input accept>`, e.g. `"application/pdf,image/*"`; only used by the file dialog, not for dropped files. */
  accept?: string
  /** Allow several files at once. Without it only the first dropped file is passed on. */
  multiple?: boolean
  /** Takes no files and looks dimmed. */
  disabled?: boolean
  /** Shows a spinner instead of the icon, sets `aria-busy` and takes no files (e.g. while uploading). */
  loading?: boolean
  /** Main text. Also the start of the accessible name. */
  label?: React.ReactNode
  /** Second, muted line, e.g. the allowed formats. Part of the accessible name. */
  description?: React.ReactNode
  /** Replaces the default upload icon. Hidden from screen readers. */
  icon?: React.ReactNode
  /** Sizes and spaces the whole area. `id`, `name` and `aria-*` go to the `<input>`. */
  className?: string
}

/** Whether the drag carries files (and not e.g. selected text). */
function hasFiles(event: React.DragEvent) {
  return Array.from(event.dataTransfer.types).includes("Files")
}

function FileDropzone({
  className,
  onFiles,
  multiple = false,
  disabled = false,
  loading = false,
  label = "Drop files here or click to browse",
  description,
  icon,
  ...props
}: FileDropzoneProps) {
  const inactive = disabled || loading
  // Tracked even while inactive, only the highlight is derived from `inactive`.
  const [dragActive, setDragActive] = React.useState(false)
  const dragging = dragActive && !inactive
  // dragenter/dragleave also fire for every child element: count them to know
  // when the drag really left the area.
  const depth = React.useRef(0)

  const handleFiles = (files: File[]) => {
    const taken = multiple ? files : files.slice(0, 1)
    if (taken.length > 0) onFiles(taken)
  }

  return (
    <label
      data-slot="file-dropzone"
      data-dragging={dragging ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      className={cn(
        "relative flex w-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-input bg-transparent px-4 py-5 text-center text-sm transition-colors has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 data-dragging:border-primary data-dragging:bg-accent",
        inactive ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-muted/50 data-dragging:hover:bg-accent",
        className
      )}
      onDragEnter={(event) => {
        event.preventDefault()
        if (!hasFiles(event)) return
        depth.current += 1
        setDragActive(true)
      }}
      onDragOver={(event) => {
        // Without this the browser opens the dropped file instead of dropping it.
        event.preventDefault()
        event.dataTransfer.dropEffect = inactive || !hasFiles(event) ? "none" : "copy"
      }}
      onDragLeave={(event) => {
        event.preventDefault()
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setDragActive(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        depth.current = 0
        setDragActive(false)
        if (inactive) return
        handleFiles(Array.from(event.dataTransfer.files))
      }}
    >
      <input
        {...props}
        type="file"
        multiple={multiple}
        disabled={inactive}
        aria-busy={loading || undefined}
        className="sr-only"
        onChange={(event) => {
          const input = event.currentTarget
          // Copy first: the FileList is live and empties with the value.
          const files = Array.from(input.files ?? [])
          // Lets the same file be chosen again.
          input.value = ""
          handleFiles(files)
        }}
      />
      <span
        data-slot="file-dropzone-icon"
        aria-hidden="true"
        className="mb-1 flex size-6 items-center justify-center text-muted-foreground [&_svg]:size-5"
      >
        {loading ? <Spinner className="size-5" aria-hidden="true" /> : (icon ?? <Upload strokeWidth={1.5} />)}
      </span>
      <span data-slot="file-dropzone-label" className="font-medium text-balance">
        {label}
      </span>
      {description && (
        <span data-slot="file-dropzone-description" className="text-xs text-balance text-muted-foreground">
          {description}
        </span>
      )}
    </label>
  )
}

export { FileDropzone }
export type { FileDropzoneProps }
