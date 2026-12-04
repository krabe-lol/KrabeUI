---
"krabeui": minor
---

`Tabs` (`krabeui/tabs`): `TabsList` has the new prop `wrap`. With it, horizontal tabs break onto further lines when they do not fit (e.g. one tab per class), the list grows in height and the tabs start on the left; the list gets `data-wrap`. Without `wrap` nothing changes, and vertical tabs ignore it. Adds the `Wrapping` story.
