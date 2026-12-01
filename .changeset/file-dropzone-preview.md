---
"krabeui": minor
---

`FileDropzone` (`krabeui/file-dropzone`) can show an image: the new prop `preview` takes an image URL, e.g. `URL.createObjectURL(file)` for the chosen photo (the caller creates and revokes it). The image fills the whole area (`object-cover`, clipped to the rounded border), label and description move to a bar at the bottom, and the area stays clickable and droppable to replace the file. The image is decorative (`alt=""`), the accessible name stays label plus description. While `loading`, a spinner is shown over the image. If the image cannot be shown (e.g. HEIC outside Safari), the icon comes back until `preview` changes. The area has `data-preview` while an image is shown. Without `preview` nothing changes. Adds the stories `WithPreview`, `PreviewLoading`, `PreviewFallback` and `PhotoTiles` (portrait tiles with camera icon, preview and a remove button).
