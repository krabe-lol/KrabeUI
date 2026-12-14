# Status

## Aktueller Stand
- KrabeUI ist eine React-Komponentenbibliothek (shadcn/ui + Radix, Tailwind v4), die per Git-Tag als npm-Abhängigkeit eingebunden wird. Version `0.20.2` (Tag `v0.20.2`), Branch `main`.
- Ausgeliefert: 44 Komponenten, jede mit eigenem `krabeui/<komponente>`-Subpath-Export und Storybook-Story (Liste in der README).
- 0.20.2 behebt: Bei `Table cards` war der Rand der Karten am Scroll-Container abgeschnitten, er liegt jetzt innen (Story `Cards On Phone` mit Test).
- 0.20.1 behebt: `ComboboxContent` ließ sich in einem modalen `Dialog` nicht anklicken oder scrollen (Story `In Dialog` mit Test).
- 0.20.0 brachte: Bausteine für Handy-Layouts (Papierstau mobil): `BottomNav`/`BottomNavItem` (`krabeui/bottom-nav`, Menüleiste unten, Eigenbau), `SideNav mobileLabel` (unter `md` ein Knopf, der die Punkte in einem Sheet von unten zeigt), `Table cards` (unter `md` jede Zeile eine Karte; `TableCell label`/`cardRole`).
- 0.19.0 brachte: `TabsList wrap`: horizontale Tabs brechen in weitere Zeilen um, wenn sie nicht passen (z. B. ein Tab je Klasse in Papierstau).
- 0.18.0 brachte: `Stat` (`krabeui/stat`, Eigenbau: Kennzahl-Kachel aus `StatLabel`/`StatValue`/`StatDescription`, `asChild` für Link-Kachel) und `Progress` (`krabeui/progress`, auf Radix: `value`/`max`, `variant` default/success/destructive, `null` = unbestimmt) für das Dashboard in Papierstau.
- 0.17.0 brachte: `FileDropzone` mit Bildvorschau (`preview`, z. B. Objekt-URL des gewählten Fotos): Bild füllt die Fläche, Texte auf einer Leiste unten, Spinner bei `loading` darüber; lässt sich das Bild nicht anzeigen (HEIC außerhalb von Safari), kommt das Icon zurück. Für die Foto-Kacheln der Papiernennung in Papierstau.
- 0.16.0 brachte: `FileDropzone` (`krabeui/file-dropzone`, Eigenbau): gestrichelte Fläche zum Hochladen per Drag-and-Drop oder Klick, `loading`/`disabled`, Texte per `label`/`description` (Standard Englisch); filtert nicht nach `accept`.
- 0.15.0 brachte: `SideNav` / `SideNavItem` (`krabeui/side-nav`, Eigenbau): echte Link-Navigation (`<nav>`, `aria-current="page"`, `asChild` für Router-Links) im Look der vertikalen Tabs, für Untermenüs, bei denen jeder Punkt eine eigene Adresse hat.
- 0.14.1 brachte: verschachtelte Tabs — horizontale Tabs im Inhalt vertikaler Tabs bleiben horizontal (Liste und Trigger richten sich nach der eigenen Ausrichtung).
- 0.14.0 brachte: `PasswordInput` (`krabeui/password-input`, Eigenbau auf `InputGroup`): Passwortfeld mit Auge zum Anzeigen/Verbergen; Bildschirmleser-Texte per `showLabel`/`hideLabel` (Standard Englisch).
- 0.13.0 brachte: `Separator` mit optionalem Label in der Mitte (`<Separator>oder</Separator>`, horizontal und vertikal) und die fehlenden Separator-Stories. Ohne Label unverändert.
- 0.12.0 brachte: `DialogFooter` ohne grauen Streifen (kein Hintergrund, keine Trennlinie, kein Eigen-Padding): nur noch die Button-Reihe. Sichtbare Änderung für alle Dialoge in Projekten, die auf 0.12.0 gehen.
- 0.11.0 brachte: einheitlichen Look für vertikale Tabs und MasterDetail (Trennlinie, ausgewählter Eintrag `bg-muted`, rechts eckig) und Rundungen nur noch als Anteil von `--radius` (neues Token `--radius-xs`).
- 0.10.0 brachte: FileTile im Querformat (Format-Icon links, Name und Typ/Größe in zwei Zeilen, Download-Button und Aktionen rechts) und eigene Icons für weitere Formate (Dokument, Tabelle, Präsentation, Archiv, Video, Audio).
- 0.9.0 brachte: FileTile (`krabeui/file-tile`, Eigenbau: Dokument-Kacheln mit Icon oder Vorschau, Name, Meta-Zeile, ganze Kachel als Link) für die Dokumente der Veranstaltungen in Papierstau.
- 0.8.0 brachte: Select öffnet unter dem Trigger, zeigt höchstens 10,5 Einträge und hat optional eine Suche (`SelectContent searchable`). Sichtbare Änderung für alle Selects in Projekten, die auf 0.8.0 gehen.
- 0.7.0 brachte: SignaturePad (`krabeui/signature-pad`, Eigenbau auf Canvas mit Pointer-Events, ohne neue Abhängigkeit) für die Unterschrift beim Lizenzantrag in Papierstau.
- 0.6.0 brachte: aufklappbare Tabellenzeilen (`TableExpandableRow`, `TableExpandTrigger` in `krabeui/table`).
- 0.5.0 brachte: MasterDetail (`krabeui/master-detail`, Eigenbau: Liste links, Details rechts) und Typography-Anpassungen.
- 0.4.0 brachte: Sonner → Toast (`krabeui/toast`, inkl. `toast()`), Badge `success` mit Token `--success`, Alert (inkl. `success`), Accordion, Lightbox.
- Storybook-Showcase wird per `Dockerfile` (Build + nginx) gepackt. Der Gitea-Workflow `.gitea/workflows/build-and-push-docker.yml` baut bei Push auf `main` das Image `git.krabe.lol/krabe-lol/krabeui:latest`; `stack.yml` ist das Portainer-Stack dazu (Host-Port 5003).
- Ports (belegt): dev 4060 und preview 4063 (`vite.config.ts`, `strictPort: true`), Storybook 4061 (`npm run storybook`, `--exact-port`), Vitest-Browser-API 4062 (`strictPort: true`), lokaler Docker-Container 4064 (`docker-compose.yml`). Entspricht `ports.md`.
- Nicht eingecheckt (untracked): `docker-compose.yml`, `.dockerignore`.

## Offene Aufgaben
- Beim Update auf 0.4.0 in den Projekten `krabeui/sonner` durch `krabeui/toast` ersetzen: delidishes (`LazyToaster.tsx`, dazu die `toast`-Importe aus `sonner`) und papierstau (`components/ui/sonner.tsx`, wird dort selbst erledigt).
- Entscheiden, ob `docker-compose.yml` (lokaler Build) neben `stack.yml` (Registry-Image) bleibt; danach `docker-compose.yml` und `.dockerignore` einchecken oder verwerfen.

## Entscheidungen
- `Table cards` ist reines CSS (gleiches Markup, unter `md` per `group-data-cards/table` umgestylt) statt einer eigenen Kartenkomponente: Projekte ergänzen nur `label`/`cardRole` an den Zellen, der Desktop bleibt unverändert. Die Karte hat einen Ring statt Rahmen, weil `TableBody` den Rahmen der letzten Zeile entfernt. `SideNav` mit `mobileLabel` rendert die Einträge zweimal (Liste ab `md`, Sheet darunter), damit der Aufrufer sie nur einmal übergibt.
- `StatValue` hat immer `text-foreground`, keine Statusfarbe auf der Zahl: Der Status steht per Badge, Icon oder Beschreibung dabei, damit er nicht nur an der Farbe hängt. Hover und Fokus-Ring hat `Stat` nur als Link/Button (`[a&]:`/`[button&]:`).
- Die `Progress`-Spur ist eine hellere Stufe derselben Farbe wie der Indikator (`bg-primary/20` zu `bg-primary`), damit der Zustand über den ganzen Balken lesbar ist. Der Wert wird auf 0..`max` begrenzt, bevor er an Radix geht (Radix meldet sonst einen Fehler), die Breite ist `value / max`. Es gibt kein `warning`, weil KrabeUI kein `--warning`-Token hat.
- `Separator` mit Label (Children) zeichnet je eine Linie links und rechts bzw. oben und unten neben das Label, statt eine durchgehende Linie mit Hintergrund hinter dem Label zu überdecken: So passt er auf jeden Untergrund (Card, Muted …). Nicht dekorativ übernimmt er das Label per `aria-labelledby` als Namen, weil `role="separator"` seinen Inhalt vor Screenreadern verbirgt.
- `DialogFooter` ist nur die Button-Reihe ohne Hintergrund und Rahmen (Wunsch des Inhabers, gilt für alle Projekte). Den Abstand zum Inhalt liefert das `gap-4` von `DialogContent`. `CardFooter` behält bewusst den grauen Streifen (`bg-muted/50`, `border-t`), `SheetFooter` hat ihn nicht.
- Rundungen sind immer ein Anteil von `--radius` (neu: `--radius-xs` = 0,4×). Die festen px-Obergrenzen und -Abzüge aus shadcn sind entfernt, damit das Projekt die Rundung frei setzen kann. Ecken, die eckig sein sollen, sind ausdrücklich eckig. Die Regel steht in `CLAUDE.md` (Projektspezifisch) und in der README.
- Vertikale Tabs und MasterDetail haben denselben Look: Trennlinie zur Detailansicht, ausgewählter Eintrag `bg-muted` ohne Rahmen und Balken, links gerundet, rechts eckig an der Linie. Bei MasterDetail zeichnen Liste (`border-r`) und Content (`border-l`, `-ml-px`) die Linie beide, damit sie trotz der sticky Liste so weit reicht wie die längere Spalte.
- shadcns Custom-Variants (`data-active`, `data-vertical`, `data-horizontal` …) nutzen `:where()` und haben deshalb keine Spezifität. Overrides darin verlieren gegen normale `group-data-[…]`-Klassen. Deshalb sind die nur horizontal gültigen Tab-Stile mit `group-data-horizontal/tabs:` eingeschränkt, statt sie vertikal zu überschreiben.
- `FileDropzone` ist ein `<label>` um ein echtes, per `sr-only` verstecktes `<input type="file">`, statt ein fokussierbares Element mit `input.click()`: Klick, Enter und Leertaste öffnen den Dateidialog nativ, das Label ist der zugängliche Name, der Fokus-Ring kommt per `has-focus-visible:`. Abgelegte Dateien werden nicht nach `accept` gefiltert (prüft der Aufrufer), Flackern beim Überfahren von Kindelementen verhindert ein Zähler für dragenter/dragleave.
- `FileDropzone` bekommt für die Vorschau eine fertige URL (`preview`), nicht die Datei: Erzeugen und Freigeben der Objekt-URL bleibt beim Aufrufer, der weiß, wann die Datei ersetzt oder verworfen ist (Muster in der Story `PhotoTiles`: URL beim Auswählen erzeugen, nicht im Effekt, damit StrictMode sie nicht vorzeitig freigibt). Ohne Vorschau hält ein `display: contents`-Wrapper Label und Beschreibung als direkte Kinder der Fläche, das Layout bleibt unverändert.
- FileTile macht die ganze Kachel per Stretched-Link (`after:absolute inset-0` am Namen) klickbar, statt sie in ein `<a>` zu packen: So bleiben Download-Button und Aktionen rechts eigene, gültige Bedienelemente (kein Button im Link).
- Der FileTile-Download ist ein `<a download>` mit `buttonVariants`, nicht `Button asChild`: `Button` mit `icon` reicht seine Kinder gefiltert als Array an Radix' `Slot` weiter, und der wirft dann einen Fehler.
- Select öffnet standardmäßig unter dem Trigger (`position="popper"`). Radix' `item-aligned` setzt die Höhe selbst bis zum Fensterrand und rechnet ein Suchfeld über der Liste nicht ein, lässt sich also weder auf 10,5 Einträge begrenzen noch mit der Suche kombinieren.
- Die Select-Suche blendet nicht passende Einträge nur aus (`hidden`) und unmountet sie nicht. So zeigt der Trigger den gewählten Wert weiter an, und Radix' Pfeiltasten-Navigation überspringt die ausgeblendeten Einträge. Radix setzt den Fokus beim Öffnen und beim Hover auf Einträge; Tippen holt ihn ins Suchfeld zurück (`handleSearchKeyDownCapture`).
- SignaturePad exportiert immer schwarze Tinte auf Weiß (wie Papier), während beim Zeichnen die Theme-Farbe gilt: Das Bild ist ein Dokument und muss überall lesbar bleiben.
- Accordion-Keyframes (`accordion-down`/`-up`) und `--animate-accordion-*` stehen selbst in `src/index.css`, statt sich auf `tw-animate-css` bzw. shadcns `tailwind.css` zu verlassen.
- `optimizeDeps.include: ['expect-type']` im Storybook-Testprojekt (`vite.config.ts`): Ohne Vorbündeln des CommonJS-Pakets hing der Vitest-Browserlauf zeitweise, weil keine Testdatei `expectTypeOf` importieren konnte.
- Lightbox ist ein Eigenbau auf Radix `Dialog` (shadcn hat keine): Galerie-Navigation, Wischgesten nach dem Muster von `Sheet`, Thumbnail-Leiste; kein Zoom. Rendert immer im Dark-Look (`dark`-Klasse auf Overlay und Content).
- Grün für Erfolg kommt aus dem neuen Token `--success` (wie `--destructive` ohne Foreground-Token), damit Projekte es überschreiben können.
- Toast statt Sonner als Komponentenname, weil geläufiger. `krabeui/sonner` entfällt ohne Übergangs-Alias, da Projekte Versionen pinnen. `toast()` wird mitexportiert, damit Projekte kein eigenes `sonner` brauchen und `toast()` sicher dieselbe Instanz wie `<Toaster />` erreicht.
- Auslieferung per Git-Tag statt Registry: Projekte pinnen eine Version, Updates ändern deren UI erst bei bewusstem Bump (README). `prepare`-Script baut `dist/` bei der Installation.
- Radix zuerst: Gibt es mehrere shadcn-Komponenten für dieselbe Aufgabe, wird die Radix-basierte ausgeliefert (daher `Sheet` statt `Drawer`/vaul). Nicht-Radix nur ohne Radix-Alternative (z. B. `Combobox` mit Base UI, `Command` mit cmdk) – README.
- Theming nur über CSS-Variablen im jeweiligen Projekt, nie durch Ändern des Komponenten-Quellcodes (README).
- Versionierung und Changelog über Changesets (`.changeset/`, `CHANGELOG.md`).
- Fester Port-Block ab 4060 mit `strictPort`, damit KrabeUI nicht mit Nachbarprojekten kollidiert (Kommentar in `vite.config.ts`). Vitest-Port 4062 explizit, weil der Vitest-Standard (63315) unter Windows in einen reservierten Bereich fallen und mit EACCES scheitern kann.
- Docker-Image enthält nur den Storybook-Build, da die Bibliothek selbst keinen Server hat; `npm ci --ignore-scripts`, weil `prepare` (tsup) `src/` bräuchte und der Storybook-Build `dist/` nicht benötigt (Dockerfile).
- Workflow nutzt kein Marketplace-Action, nur Shell, weil diese Actions mit dem Runner in einem anderen Projekt nicht funktionierten (Kommentar im Workflow).

## Bekannte Probleme
- `package.json` nutzt `latest` für `vitest`, `@vitest/browser-playwright`, `@vitest/coverage-v8` und `playwright` – Builds sind dadurch nicht reproduzierbar (nur über `package-lock.json` abgefedert).
- `.dockerignore` ist untracked: Der CI-Build klont das Repo und bekommt sie nicht.
- `FieldSeparator` (shadcn) legt sein Label mit `bg-background` über die Linie. Auf anderem Untergrund (z. B. in einer Card im Dark Mode) entsteht dort ein sichtbarer Kasten. Könnte auf `Separator` mit Label umgestellt werden.
- `Button` mit `icon` und `asChild` zusammen wirft einen Fehler (Radix `Slot` bekommt ein Array statt eines Elements). In KrabeUI selbst nutzt das bisher nichts.
