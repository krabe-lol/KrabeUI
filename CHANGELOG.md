# krabeui

## 0.20.2

### Patch Changes

- edd68e2: `Table cards` (`krabeui/table`): below `md` the outline of the cards was cut off by the scrolling container. It is now drawn inside the card. Adds the `Cards On Phone` story.

## 0.20.1

### Patch Changes

- 405f23b: `ComboboxContent` (`krabeui/combobox`): inside a modal `Dialog` the list could not be clicked or scrolled with the mouse or by touch, only used with the keyboard. It now takes the pointer back and keeps wheel and touch scrolling from the dialog. Adds the `In Dialog` story.

## 0.20.0

### Minor Changes

- 2505733: Mobile layouts. New `BottomNav` and `BottomNavItem` (`krabeui/bottom-nav`): the app's main menu as a bar fixed to the bottom of a phone screen, each entry an icon above a short label (the last `<span>`, cut off when too long), `active` sets `aria-current="page"`, `asChild` for router links or a `<button>` (e.g. "More"); `aria-label` is required, the bar is `h-16` plus the safe area, hide it on wide screens with `className` (e.g. `md:hidden`). `SideNav` (`krabeui/side-nav`) has the new prop `mobileLabel`: below `md` (768px) the list is replaced by a full-width button with that label that opens the same entries in a bottom `Sheet`; choosing an entry closes it. Without `mobileLabel` nothing changes. `Table` (`krabeui/table`) has the new prop `cards`: below `md` the head row is hidden, every row is a card and every cell a line in it; `TableCell` takes `label` (caption in the card, e.g. the column name) and `cardRole` (`"title"`, `"actions"` or `"hidden"`), empty cells are left out. Without `cards` tables look as before. Adds the stories `Components/Bottom Nav`, `Side Nav/Collapsible` and `Table/Cards`.

## 0.19.0

### Minor Changes

- bd002b9: `Tabs` (`krabeui/tabs`): `TabsList` has the new prop `wrap`. With it, horizontal tabs break onto further lines when they do not fit (e.g. one tab per class), the list grows in height and the tabs start on the left; the list gets `data-wrap`. Without `wrap` nothing changes, and vertical tabs ignore it. Adds the `Wrapping` story.

## 0.18.0

### Minor Changes

- 515f5a5: Add `Stat` (`krabeui/stat`) and `Progress` (`krabeui/progress`) for key-figure tiles, e.g. a dashboard. `Stat` is composed like `Card`: `Stat` (the tile: `bg-card`, ring, compact `p-4`, `min-w-0`), `StatLabel` (small muted caption, an SVG icon inside gets `size-4`), `StatValue` (large `tabular-nums` figure, always `text-foreground`, so a status is shown with a `Badge`, icon or description instead of colouring the number; a nested `<span>` such as "/ 20" can be styled by the caller) and `StatDescription` (muted extra line). `Stat` has `asChild` so the whole tile can be a link or button; only then it gets the hover background and the focus ring. `Progress` wraps Radix `Progress`: `value` (number, or `null` for indeterminate, clamped to 0..`max`) and `max` (default 100) set the width as `value / max`; `variant` is `default`, `success` or `destructive`, with the indicator in the full colour and the track a lighter step of the same colour. The bar is `h-2` and round, and its width change is not animated with `prefers-reduced-motion`. Accessibility: Radix sets `role="progressbar"` and the `aria-value*` attributes; give the bar a name with `aria-label` or `aria-labelledby`. Adds the stories `Components/Stat` (single tile, icon, badge, progress inside, link, KPI row in a responsive grid) and `Components/Progress` (variants, custom `max`, empty and full, indeterminate).

## 0.17.0

### Minor Changes

- 68fbf11: `FileDropzone` (`krabeui/file-dropzone`) can show an image: the new prop `preview` takes an image URL, e.g. `URL.createObjectURL(file)` for the chosen photo (the caller creates and revokes it). The image fills the whole area (`object-cover`, clipped to the rounded border), label and description move to a bar at the bottom, and the area stays clickable and droppable to replace the file. The image is decorative (`alt=""`), the accessible name stays label plus description. While `loading`, a spinner is shown over the image. If the image cannot be shown (e.g. HEIC outside Safari), the icon comes back until `preview` changes. The area has `data-preview` while an image is shown. Without `preview` nothing changes. Adds the stories `WithPreview`, `PreviewLoading`, `PreviewFallback` and `PhotoTiles` (portrait tiles with camera icon, preview and a remove button).

## 0.16.0

### Minor Changes

- f386284: Add `FileDropzone` (`krabeui/file-dropzone`): a dashed area to upload files by drag and drop or by click, e.g. for the documents of an event in a narrow sidebar. Props: `onFiles` (required, called with the chosen or dropped files, never with an empty list), `accept`, `multiple` (without it only the first dropped file is passed on), `disabled`, `loading` (spinner instead of the icon, `aria-busy`, takes no files), `label` (English default "Drop files here or click to browse"), `description` (muted second line, e.g. the allowed formats), `icon` (replaces the default upload icon) and `className` (sizes the whole area); `id`, `name`, `required` and `aria-*` go to the `<input>`. Files are not filtered by `accept` (it only narrows the file dialog), so check the type in the caller. While files are dragged over the area (not text) it sets `data-dragging` and is highlighted; moving over child elements does not flicker, and `disabled`/`loading` neither highlight nor accept drops. The input is reset after each choice, so the same file can be chosen again. Accessibility: the area is a `<label>` around a real, visually hidden `<input type="file">`, so click, Enter and Space open the file dialog natively, the label text plus description is the accessible name, and the focus ring is drawn around the whole area.

## 0.15.0

### Minor Changes

- a3769fa: Add `SideNav` and `SideNavItem` (`krabeui/side-nav`): a vertical navigation of real links, e.g. a page's sub-menu. `SideNav` is a `<nav>` (required `aria-label`) with a list inside; `SideNavItem` renders an `<a>` or, with `asChild`, the given child such as a router `Link`. `active` sets `aria-current="page"` and the highlighted look. It looks like vertical `Tabs` (`variant="line"`) and `MasterDetailList`: a divider towards the content, the current entry with `bg-muted`, rounded on the left only. Use it instead of vertical `Tabs` when each entry has its own address.

## 0.14.1

### Patch Changes

- de42f9e: `Tabs` (`krabeui/tabs`): `TabsList` and `TabsTrigger` now style themselves by their own orientation instead of the outer `group/tabs`. Horizontal tabs inside vertical tabs (e.g. in the content next to a vertical sub-menu) were shown vertically before. No visible change for tabs that are not nested. Adds the `Nested` story.

## 0.14.0

### Minor Changes

- 7135642: Add `PasswordInput` (`krabeui/password-input`): a password field with an eye button inside the field that shows or hides the password. Built on `InputGroup`, so it looks exactly like `Input`. Takes all props of a normal `<input>` except `type`; `className` sizes the whole field. The toggle is uncontrolled by default (`defaultVisible`), or controlled with `visible` / `onVisibleChange`. The button has `aria-pressed`, is disabled with the input, keeps the focus in the field on mouse clicks and never submits a form. Its screen-reader labels are set via `showLabel` / `hideLabel` (English defaults "Show password" / "Hide password").

## 0.13.0

### Minor Changes

- fbdff14: `Separator` (`krabeui/separator`) can show a label in the middle: children are rendered between two lines (`<Separator>or</Separator>`), horizontally or vertically. The lines stop at the label instead of running behind it, so it works on any background. A non-decorative separator takes the label as its accessible name. Without children `Separator` renders exactly as before. Also adds the Separator stories.

## 0.12.0

### Minor Changes

- 984c8c0: `DialogFooter` (`krabeui/dialog`) is now just the row of buttons: the grey strip with the top border, the muted background, the rounded bottom corners and its own padding are gone, and the footer no longer reaches to the dialog edges (no negative margins). The spacing to the content above comes from the gap of `DialogContent`. Visible change for every dialog with a footer in projects that move to this version.

## 0.11.0

### Minor Changes

- ec9b01c: Vertical `Tabs` and `MasterDetail` share one look: a divider line between the list and the content, and the selected entry has a `bg-muted` background without border or indicator bar, rounded on the left (by `--radius`) and always square on the right, where it meets the divider. Vertical `TabsList` no longer has the muted pill background (both variants); `MasterDetailList` shows the divider below itself on narrow screens.

  Corner rounding is now always a fraction of `--radius`: the new token `--radius-xs` (× 0.4) joins `--radius-sm` … `--radius-4xl`, and the fixed pixel caps and offsets from shadcn are gone (`Button` xs/sm, `Toggle`/`ToggleGroup` sm, `Select` trigger sm, `Checkbox`, `InputGroup` buttons and kbd, `Tooltip` arrow, inline code in `Typography`). With the default `--radius` the look barely changes; with a large project radius small controls now get rounder too.

## 0.10.0

### Minor Changes

- cc9599e: `FileTile` (`krabeui/file-tile`) is now a compact landscape tile: a small format icon (or image `preview`) on the left, name and `meta` in the middle on one line each (two lines of text in total), and a new download button on the right (`<a download>` for `href`, or `downloadHref`; label via `downloadLabel`, default "Download"). `actions` sit after the download button instead of in the top-right corner. More formats get their own icon: document, spreadsheet, presentation, archive, video and audio besides PDF and image (`kind` accepts them too). `FileTileGrid` columns are at least 16rem wide.

## 0.9.0

### Minor Changes

- deee2b8: Add `FileTile` and `FileTileGrid` (`krabeui/file-tile`): small tiles for documents or other files, laid out side by side and wrapping on narrow screens. A tile shows an icon by the extension of `name` (PDF, image, other; override with `kind`) or an image `preview`, the name on up to two lines and an optional `meta` line (e.g. type and size). With `href` the whole tile is the link; `actions` (e.g. a `DropdownMenu`) sit in the top-right corner and stay clickable on their own.

## 0.8.0

### Minor Changes

- 33fe9bd: `Select` (`krabeui/select`): the list now opens below the trigger (`position="popper"` is the default) and shows at most 10.5 items before it scrolls. New `searchable` prop on `SelectContent` adds a search field above the first item that filters items by their text (`textValue`, or plain-text children) while typing; groups and separators without a match are hidden, `searchEmpty` (default "No results found.") shows when nothing matches, Enter picks the first match. Placeholder via `searchPlaceholder` (default "Search…"). `position="item-aligned"` keeps the old placement, but without the height limit and not for use with `searchable`.

## 0.7.0

### Minor Changes

- 876c13f: Add `SignaturePad` (`krabeui/signature-pad`): draw a signature with mouse, finger or pen. `onChange` receives a PNG data URL after every stroke (always black ink on white, like paper) or `null` once cleared. Texts via `placeholder`, `clearLabel` and `label`; `aria-invalid` marks it as missing; `disabled` and `height` props.

## 0.6.0

### Minor Changes

- 569a71e: Add expandable rows to `Table` (`krabeui/table`): `TableExpandableRow` renders a row plus, while open, a detail row (`detail` prop, any content such as a nested table) spanning `colSpan` columns on a subtle `bg-muted/30` background. Controlled (`open`/`onOpenChange`) or uncontrolled (`defaultOpen`). `TableExpandTrigger` is a real chevron `button` (rotates when open, `aria-expanded`, `aria-controls`) that can sit in any cell, first or last; its labels are set via `expandLabel`/`collapseLabel` (English defaults "Expand details"/"Collapse details").

## 0.5.0

### Minor Changes

- c09b1fb: Add `MasterDetail`, KrabeUI's own list-with-details layout (`krabeui/master-detail`): `MasterDetailList` with `MasterDetailItem` (title, optional second line and badge) and `MasterDetailAction` (e.g. a "+ New" button inside the list) on the left, `MasterDetailContent` and `MasterDetailEmpty` on the right. Controlled (`value`/`onValueChange`) or uncontrolled (`defaultValue`); the selected entry carries `aria-current`, arrow keys/Home/End move between entries. The list sits above the details on narrow screens and scrolls when it is longer than the screen.
- c09b1fb: Typography: no letter-spacing (tracking) on h1-h4, h2 loses its underline, and the default bottom margin is `mb-4`.

## 0.4.1

### Patch Changes

- Ship the `accordion-down`/`accordion-up` keyframes and `--animate-accordion-*` tokens in `krabeui/styles.css` itself, so `Accordion` animates without relying on `tw-animate-css` or shadcn's `tailwind.css` providing them.

## 0.4.0

### Minor Changes

- **Breaking:** Rename `Sonner` to `Toast`, the more common name. The subpath export is now `krabeui/toast`; `krabeui/sonner` is removed, so change `import { Toaster } from "krabeui/sonner"` to `"krabeui/toast"`. `krabeui/toast` also re-exports `toast()`, so `import { Toaster, toast } from "krabeui/toast"` works without depending on `sonner` directly and always reaches the same `sonner` instance as `<Toaster />`. The Storybook page moves from Components/Sonner to Components/Toast.
- Add `Alert`, `Accordion` and `Lightbox`, each with its own `krabeui/<component>` subpath export and Storybook coverage.

  - `Alert` is shadcn's, plus a `success` variant using the new `--success` token.
  - `Accordion` is shadcn's (Radix `Accordion`).
  - `Lightbox` is KrabeUI's own image viewer on Radix `Dialog`: `<Lightbox images>` with `<LightboxTrigger index>` around your own previews, previous/next buttons, arrow keys, a counter, a thumbnail strip, touch swipes to page and to close, controllable `open`/`index`, and translatable `labels`.

- Add a `success` variant to `Badge`, styled like `destructive` but green. It uses a new `--success` token (`bg-success`, `text-success`, ...), with defaults for light and dark mode that projects can override like any other token.

## 0.3.0

### Minor Changes

- Add Command (built on `cmdk`, with `CommandDialog` for command palettes), Sheet, Skeleton, and Slider, each with its own `krabeui/<component>` subpath export and Storybook coverage.

  `Sheet` goes beyond shadcn's version: on touch devices it closes when swiped toward its edge (past a quarter of its size, or with a quick flick), and snaps back otherwise. Mouse drags never swipe; swipes starting in inputs, sliders, or elements with `data-sheet-no-swipe` are ignored, and scrollable content scrolls before the sheet moves. Opt out with `<SheetContent swipeToClose={false}>`.

  KrabeUI deliberately ships no `Drawer`: when shadcn offers several components for the same job, only the Radix-based one is included, so edge-anchored panels are always a `Sheet` (Radix `Dialog`) rather than shadcn's `vaul`-based `Drawer`.

## 0.2.0

### Minor Changes

- **Breaking:** `Button`'s `icon`/`icon-xs`/`icon-sm`/`icon-lg` size values are removed. Icon-only buttons are now a boolean `icon` prop combined with the regular `size` (`xs`/`sm`/`md`/`lg`), e.g. `size="lg" icon` replaces `size="icon-lg"`. When `icon` is set, any plain-text children are no longer rendered, so an icon-only button's accessible name should come from `aria-label` instead.

  Also, an icon child tagged `data-icon="inline-start"` or `data-icon="inline-end"` now actually controls its visual position (via `order`), instead of only affecting padding as before.

- `DropdownMenuTrigger` now renders a chevron-down indicator after its content by default; pass `showChevron={false}` to opt out.

  Fixed `--font-heading` so it can actually be overridden independently of `--font-sans` -- it now falls back to `--font-sans` only when a project doesn't set it, instead of always resolving to the main font regardless of what a project sets `--font-heading` to.

- Add Field, Separator, Tabs, Typography, AspectRatio, Breadcrumb, ButtonGroup, InputGroup, Combobox, Empty, RadioGroup, Sonner (Toaster), Spinner, Switch, Textarea, Toggle, ToggleGroup, and Tooltip, each with its own `krabeui/<component>` subpath export and Storybook coverage. `Combobox` is built on Base UI's `Combobox` rather than Radix, since Radix has no native combobox primitive.

## 0.1.0

### Minor Changes

- 1d6fef3: Initial release: Button, Input, Label, Card, Dialog, Dropdown Menu, Select, Checkbox, Badge, and Table, built on shadcn/ui + Radix primitives, with the KrabeUI CSS custom-property theming layer.
