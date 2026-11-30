---
name: Storia
description: Every draft wears the colour a production prints its revision on; ink type in Figtree on white, a soft paper rail, and Courier Prime for the script.
colors:
  ink: "#1B1B1F"
  ink-hover: "#3A3A40"
  muted: "#57534E"
  paper: "#FFFFFF"
  rail: "#F3F1EC"
  rail-hover: "#E9E5DE"
  tint: "#F7F5F1"
  wash: "#EFEBE4"
  hair: "#E6E1D8"
  hair-strong: "#CFC8BC"
  signal: "#b5473c"
  text-selection: "rgb(143 182 234 / 0.4)"
  revision-white: "#FFFFFF"
  revision-white-edge: "#D9D4CB"
  revision-blue: "#CFE3FF"
  revision-blue-edge: "#8FB6EA"
  revision-pink: "#FFD3E0"
  revision-pink-edge: "#E99BB3"
  revision-yellow: "#FFF1A8"
  revision-yellow-edge: "#DCC64E"
  revision-green: "#CDEFC4"
  revision-green-edge: "#8CCB7C"
  revision-goldenrod: "#F5C451"
  revision-goldenrod-edge: "#C9962A"
  revision-buff: "#F0DDB8"
  revision-buff-edge: "#CDB07A"
  revision-salmon: "#FFC2AD"
  revision-salmon-edge: "#E68E70"
  revision-cherry: "#F7A1B0"
  revision-cherry-edge: "#D86479"
typography:
  wordmark:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: "2.5rem"
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "2.25rem"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.5rem"
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: "1.25rem"
    letterSpacing: "0em"
  small:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  meta:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
    fontFeature: "tnum"
  control:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: "1.25rem"
  script:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "12pt"
    fontWeight: 400
    lineHeight: 1.2
  sheet:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.2
  sheet-large:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "11.5px"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  strip: "3px"
  row: "6px"
  control: "8px"
  segment: "7px"
  card: "10px"
  bar: "12px"
  full: "9999px"
spacing:
  rule-gap: "12px"
  gutter: "16px"
  card-x: "16px"
  card-y: "14px"
  grid-gap: "16px"
  gutter-wide: "32px"
  section-gap: "40px"
  bar-height: "64px"
  rail-width: "280px"
components:
  rail:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.ink}"
    width: "{spacing.rail-width}"
  rail-row:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.row}"
    padding: "8px 8px"
  rail-row-hover:
    backgroundColor: "{colors.rail-hover}"
  rail-row-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    height: "40px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  icon-button:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    size: "36px"
  icon-button-hover:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
  card-band:
    height: "10px"
  card-new:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    height: "120px"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.sheet}"
    rounded: "{rounded.control}"
    padding: "22px 18px 0 26px"
  sheet-large:
    typography: "{typography.sheet-large}"
    padding: "28px 18px 0 34px"
  revision-chip:
    backgroundColor: "{colors.revision-blue}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.full}"
    height: "28px"
    padding: "0 12px"
  revision-strip-page:
    backgroundColor: "{colors.revision-pink}"
    rounded: "{rounded.strip}"
    width: "18px"
    height: "26px"
  scene-row:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.row}"
    padding: "5px 8px"
  scene-row-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  segmented-track:
    backgroundColor: "{colors.rail-hover}"
    rounded: "{rounded.card}"
    padding: "3px"
  segmented-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.segment}"
    height: "32px"
  filter-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    typography: "{typography.small}"
    rounded: "{rounded.control}"
    height: "36px"
    padding: "0 10px"
  status-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.bar}"
    height: "48px"
  menu:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    width: "288px"
  menu-item:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "10px 16px"
  wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
---

# Design System: Storia

## Overview

**Creative North Star: "Revision Pages"**

On a film or TV production, every round of script changes is printed on the next colour of paper: white, then blue, pink, yellow, green, goldenrod, buff, salmon, cherry. Storia gives each document in a project the next colour in that order, so a writer learns the ritual by using it. The draft's colour is its identity: it shows as the paper of its first-page sheet, as a stripe in the project card's band, as a chip that names it ("Blue pages"), and as a page in the strip of all the project's drafts. That paper is the only colour in the world.

Everything around the paper is ink on white. The interface is set in Figtree, bold where it names things, never smaller than `text-sm`. The folder rail is a soft, warm neutral paper tint with a hairline edge, and the current folder or project in it is a white slip laid on top. The one primary action on a surface is a solid ink button with white text, and focus rings are ink. The script keeps its own voice in Courier Prime at industry metrics, quoted in miniature on the sheets.

The world rejects the grey SaaS dashboard with one accent, and the cream-paper writing-app look: the rail is a neutral warm grey rather than cream, there is no serif display face, and all the colour sits in saturated revision paper rather than in the chrome.

The world is scoped by the `.sw-rev` class beside `.sw`; a surface joins it by adding the class. It covers every screen: home (`/home`), the folder page (`folder/:id`), the project page (`project/:id`), the folder rail, the screenplay editor (`document/:id`) with its scene and project rails, the dialogs, Settings, loading and load errors, and the signed-out screens. The tokens are on `.sw` in `world.css` and the `.sw-rev` rules refine the shared classes; a new surface always carries `sw sw-rev`.

**Key Characteristics:**
- Revision colours are the only colour, and they appear only as paper.
- Ink text, ink primary buttons, ink focus rings, on a white ground.
- A warm neutral paper rail (#F3F1EC) whose current row is a white slip.
- Figtree for the interface, `text-sm` at the smallest; Courier Prime for the script only.
- 8px controls and 10px cards; soft ink-tinted shadows that belong to paper.
- Sentence case throughout; stored capitals read in title case outside the script.

## Colors

Ink on white with a warm neutral rail; colour arrives only as the paper a draft is printed on.

### Primary
- **Ink** (ink): interface text, the script, the wordmark, the solid primary button, the focus ring (2px outline, 2px offset), the input focus border, and the 2px outline that marks the current page in the revision strip, the latest draft on the project shelf and the open document's card in the editor's project rail. 16:1 on white.
- **Ink Hover** (ink-hover): the primary button under the pointer.

### Secondary: the revision papers
Nine paper colours, each with a darker **edge** for its border, in the order a production prints them: **White** (revision-white), **Blue**, **Pink**, **Yellow**, **Green**, **Goldenrod**, **Buff**, **Salmon**, **Cherry**. A project's documents are ordered by when they were made (`createdOn`, oldest first, ties by id); the first is White, each next one takes the next colour, and after Cherry the cycle starts again. They are applied through two variables, `--sheet-ground` (the paper) and `--edge` (its border), which sheets, chips, the strip and the stack read.

### Neutral
- **Paper** (paper): the page ground, cards, buttons, inputs, menus, and the current rail row.
- **Paper Rail** (rail): the ground of the folder rail and the editor's scene and project rails, a soft warm neutral tint. **Rail Hover** (rail-hover) is its row and icon hover.
- **Pressed Paper** (tint): pressed fills, loading slabs, and an unreadable document's placeholder sheet.
- **Wash** (wash): icon-button hover, key caps, a breadcrumb link's hover, the plain stripe on a project with no documents, the hatching in an unreadable strip slot, and the quietest rules.
- **Hairline** (hair): the rail edge, card borders, the current rail row's ring.
- **Strong Hairline** (hair-strong): button and input borders, the dashed New card, an unreadable slot's dashed edge, borders under hover.
- **Quiet Ink** (muted): secondary text, meta, icons at rest; 7.4:1 on white and 6.6:1 on the rail.
- **Text Selection** (text-selection): selected text takes the Blue edge at 40%.

### Tertiary
- **Signal Red** (signal): errors only.

### Named Rules
**The Revision Paper Rule.** Revision colours are the only colour in the world, and they live only on paper: sheets, the stack, card bands, chips and the strip. They are never text colour, never a button, link or icon colour, and never a category code chosen by hand. A draft's colour comes from its position in the project's creation order, nothing else.

**The Ink Rule.** Where another app would reach for an accent, Storia uses ink: the one primary action is solid ink with white text, focus rings are ink, and "this one" is marked with an ink outline (the strip's current page, the shelf's latest draft) or a white slip (the rail's current row).

**The Neutral Rail Rule.** The rail is a warm neutral paper tint, never a revision colour and never cream. Its hover is one step darker; its current row is white.

## Typography

**Interface Font:** Figtree (with system-ui, sans-serif), weights 400, 600, 700 and 800 in use.
**Script Font:** Courier Prime (with Courier New, Courier, monospace).

**Character:** Figtree is a plain, friendly sans that holds up bold at large sizes and stays open at `text-sm`; Courier Prime is the script's industry face. They never swap roles.

### Hierarchy
- **Wordmark** (800, `text-2xl`, -0.02em, Ink): "Storia" in the rail and, with the rail hidden, in the bar, led by the icon (`public/favicon.svg`, the S on its stack of revision pages) at 1.3em, sized to the letters so it scales with every wordmark, from the rail's to the sign-in card's and the landing page's.
- **Display** (700, `text-3xl`, `text-4xl` from 640px, tracked tight): the page heading (home's greeting, the folder or project name).
- **Headline** (700, `text-3xl`, tracked tight): the latest draft's name in Where you left off.
- **Title** (600, `text-lg`, 24px line, tracked tight): card names, two lines before they clamp. Shelf document names are 700 at `text-lg`, `text-xl` on the latest.
- **Body** (400, `text-base`): page meta under the heading, descriptions on the page and in Where you left off, inputs, menu items, the New card's label.
- **Section** (700, `text-lg`, Ink; `sw-section`): page section headings ("Where you left off", "Projects 5", "Documents 5"), with the count beside the name at 400 in Quiet Ink and no rule after it; the space above a section separates it.
- **Label** (700, `text-sm`, normal tracking, Ink): the rail's "Folders", form labels, and small panel headings ("Keys", "Account").
- **Small** (400, `text-sm`): rail rows, card descriptions and feet, the figures line, cast, dates, the strip's caption and the lesson line, the editor's save status, status bar and keyboard reference. This is the floor everywhere except the editor's dense rails.
- **Meta** (400, `text-xs`, tabular numerals, Quiet Ink): only inside the editor's scene rail, for scene numbers, Int/Ext and time, screen time, a character's counts and the current scene's cast.
- **Control** (700): buttons at `text-base` (`sw-button`, 40px tall), and revision chips at `text-sm`; Continue writing in Where you left off is `text-base` at 48px tall.
- **Script** (12pt Courier Prime, 1.2 line): the editor page. On screen the type keeps its size, 16px, and a narrower page wraps instead of shrinking: the page is at most 85ch, and its margins take only what's left beside the full 60-character line (split 3:2, from 15ch and 10ch down to 2ch each), so the line keeps its full width until the margins have given way; and each indent and width is its share of the 60-character line through a container query on the page (exactly the industry ch measures at full width). Below 640px it keeps 16px and drafts edge to edge with roomier proportional indents, while the PDF and the page count keep exact layout. Scene headings are 700 and uppercase; cues, transitions and shots uppercase. Act breaks are centred, uppercase and underlined, and each ACT starts a new page of the PDF (END OF ACT doesn't). Lyrics are italic at the dialogue margins. A note is Quiet Ink italic with a 2px Strong Hairline rule 1.5ch into the left margin; it never prints and counts toward no pages, running time or words. The margin element label beside the script is Figtree.
- **Sheet** (10px Courier Prime, 1.2 line; **Sheet Large** 11.5px on the latest draft): the script quoted in miniature on sheets, with the screenplay indents as proportions.

### Named Rules
**The Standard Scale Rule.** Outside the editor, interface text uses Tailwind's standard sizes only (`text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`), never arbitrary pixel sizes. In this world the floor is `text-sm`; the one exception is Meta (`text-xs`) in the editor's scene rail, where a row carries four columns in 280px. Shared classes reach the scale through `@apply`. Only two things keep exact sizes: the script page, set to industry screenplay metrics, and the sheets' miniature Courier (10px, 11.5px on the latest), which is the script drawn to scale.

**The Two Voices Rule.** Figtree for everything that is interface, Courier Prime for everything that is script, including the script in miniature on a sheet. A sheet with nothing written says "Nothing written yet" in Figtree, because that line is interface.

**The Sentence Case Rule.** Interface text is sentence case at normal tracking. No uppercase, letter-spaced labels and no eyebrow labels above headings; a section is named by its own heading.

**The Title Case Rule.** Scene headings, character cues and act breaks print in capitals; outside the script they read in title case, set the way a book title is ("BACK OF THE VAN" becomes "Back of the Van"). Small words (a, an, the, and, but, or, of, in, on, at, to, by, for, from, with, as, vs) stay lower case unless they open or close a phrase, and a phrase also opens after " - ", "/", ":" or "(". Acronyms stay in capitals: a listed set (FBI, NYPD, ICU, POV and others), Roman numerals up to XXXIX, and any word with no vowels that isn't an abbreviation like Mr, Dr, St or Sgt. Names keep their inner capitals (O'Brien, D'Angelo, McGregor, Jean-Luc); contractions and ordinals don't (Don't, Joe's, 5th). A heading's prefix reads Int, Ext, Est or Int/Ext. Inside the script, capitals stay.

## Layout

A 280px rail on the left and the content on white. From 768px the rail docks with a 1px Hairline edge; below it overlays the page over a 20% black scrim and casts a shadow. As an overlay it always starts shut, opening it isn't remembered, Escape shuts it, and it shuts when the window narrows past docking. Hiding the rail moves the wordmark into the bar.

The bar is 64px and holds controls only: the show-folders button when the rail is hidden, the breadcrumb on folder and project pages, then text buttons on the right with at most one ink primary. The folder page's are New project and the project page's New document (a plus), icon-only below 640px, each followed by the page's dot menu (Edit details, then Delete apart). Content insets 16px on phones and 32px from 640px. The page heading leads the content and is followed by 40px; sections are separated by 40px, each headed by a Label with a hairline rule 12px after it.

Cards sit in a grid of columns at least 256px wide with 16px gaps; cards in a row share the tallest card's height, and a row without descriptions stays short. Every grid ends in a dashed New card.

Where you left off places the fanned stack (300 by 340px; full width and 260px tall on phones) beside its details with a 48px gap, stacking them on phones. The project shelf lays documents out as sheets that wrap: the latest at 340px wide and 360px tall, the rest 236 by 300px, 32px apart with 40px between rows; on phones sheets take letter proportions (17:22), the latest full width and the rest two across.

The editor is three columns: the 280px scene rail, the writing desk, and the 300px project rail, both rails on Paper Rail with a hairline edge and a 64px header like the bar. From 900px both rails dock; below that they open as drawers over a 20% black scrim, and below 640px as bottom sheets over the same scrim. A sheet is the rail at full width with 12px top corners, under a 20px handle strip (a 36px by 4px Strong Hairline grabber, Ink while focused); it rises to 62% of the visible screen, and the handle, or the rail's header, drags it up to 16px from the top, back down, or away (a drag that would rest below 60% of the lower height closes it, a flick carrying it on). Tapping the handle switches the two heights. Its foot sits on the keyboard when one is up, it opens at the lower height each time and puts the keyboard away, and its lists don't pass their scroll on to the page. In a sheet the rails' headers are 48px and their collapse buttons become a close (×), at the right; the scene sheet's header leaves the wordmark to the editor's bar. On phones the sheets open from a tab bar at the desk's foot: 56px (plus the home indicator's inset) of flat Paper Rail under a Hairline, holding two 40px buttons at `text-sm`, the current scene (its number in Quiet Ink tabular numerals, the location in bold, an up chevron at the right; "Scenes" before the first heading) taking the width, then Project with the drawn two-page icon. The button whose sheet is up is the rail's white slip. With the tab bar there, the top bar drops its show-scenes and show-project buttons and the current-scene row, and starts with the wordmark alone, kept beside the trail (the one phone bar that keeps it), with the trail at the bar's centre as on wider screens, and the status bar and help float above the tab bar. Like the rest of the screen it sits under the keyboard while you write, and the loading skeletons draw it too. Every rail (these two and the folder rail, through `components/Rail.tsx`) opens like a drawer pulled from the window's edge: docked, its track slides open over 260ms on `cubic-bezier(0.16, 1, 0.3, 1)` while the panel keeps its full width, pinned to the outer edge, so its contents travel with the edge instead of squashing or fading, and the page makes room; as a drawer, it slides in over 280ms with the scrim fading alongside. Closing is quicker, 200ms on `cubic-bezier(0.32, 0, 0.67, 0)`. A shut rail is inert, and reduced motion makes both directions instant. The script is one document, so a page re-wrapping beside a sliding rail reflows on its own, and the bar gains a full-width current-scene row (number, location in bold, Int/Ext and time, chevron) that opens the scene list. The bar meets the desk with no rule or band between them, and the desk centres the page with 16px gutters at every width. The margin's element label hides on a desk under 760px wide, where the margin can't hold it; the status bar still names the element. The status bar floats at the desk's bottom left and a round help button at its bottom right.

## Elevation & Depth

Mostly flat, with soft ink-tinted shadows that belong to paper. The rail, the bar and section rules never cast one. Paper lifts: sheets carry a faint resting shadow and deepen on hover, the stack's under-sheets cast a wider soft shadow so the pile reads as physical, a card lifts on hover, and the rail's current row is a white slip with a hairline ring and a 1px shadow. Menus are Float surfaces.

### Shadow Vocabulary
- **Sheet Rest** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.04)`; the top of the stack `0 1px 3px rgb(27 27 31 / 0.08)`): every sheet at rest.
- **Sheet Hover** (`box-shadow: 0 2px 8px rgb(27 27 31 / 0.1)`): a sheet when its link is hovered.
- **Stack Under** (`box-shadow: 0 1px 2px rgb(27 27 31 / 0.08), 0 4px 10px rgb(27 27 31 / 0.06)`): the earlier drafts fanned under the latest.
- **Card Hover** (`box-shadow: 0 2px 8px rgb(27 27 31 / 0.08)`): a card under the pointer, with its border to Strong Hairline.
- **Rail Slip** (`box-shadow: 0 0 0 1px var(--hair), 0 1px 2px rgb(27 27 31 / 0.06)`): the current rail row.
- **Float** (`box-shadow: 0 0 0 1px rgb(0 0 0 / 0.05), 0 4px 16px rgb(0 0 0 / 0.08)`): the account menu, the editor's dot menu, the status bar, the help button and the keyboard reference popover.
- **Segment** (`box-shadow: 0 1px 2px rgb(27 27 31 / 0.1), 0 0 0 1px var(--hair)`): the selected segment of the editor's segmented control.
- **Current Card Ring** (`box-shadow: 0 0 0 1px var(--ui)` with an Ink border): the open document's card in the project rail, a 2px ink outline rather than a lift.
- **Rail Drawer** (`box-shadow: 0 4px 16px rgb(0 0 0 / 0.12)`): any rail opened as a drawer over the page, the folder rail below 768px and the editor's rails below 900px; a bottom sheet casts the same shadow upward (`0 -4px 16px rgb(0 0 0 / 0.12)`).

### Named Rules
**The Paper Lifts Rule.** Only paper lifts: sheets, the stack, cards on hover, the rail's white slip, and floating menus. Docked chrome (the rail, the bar, headings and rules) is flat.

## Shapes

Gently rounded. Buttons, inputs, icon buttons, the filter field, selects and sheets share an 8px corner; cards, the New card, menus and the segmented track are 10px (its segments 7px); the status bar is 12px; rail rows keep 6px; strip pages are 3px; chips and the help button are full rounds. Borders are 1px, except the New card's 2px dash and the 2px ink outline on the shelf's latest sheet. The card band is a straight 10px strip along the card's top edge, divided into equal stripes by 1px ink lines at 10%.

Icons are drawn, not set: a 24px grid, a single 1.4px stroke, round caps and joins, in the current text colour, 15 to 18px in this world.

## Components

### Buttons
Bold and plain.
- **Shape:** 8px corners, 40px tall, 16px side padding, Control type.
- **Default:** Paper with a 1px Strong Hairline; hover turns the border Ink; pressed fills Pressed Paper.
- **Primary:** solid Ink with white text and an Ink border; hover to Ink Hover. One per surface at most (New project on home; Continue writing on the latest draft).
- **Focus:** the 2px Ink ring at a 2px offset. Disabled at 55% opacity.
- **Touch:** at least 40px on coarse pointers. Fills that answer hover (Wash on icons, rows and menu items, the primary's lighter ink) apply only where the pointer can hover, so a tap never leaves one behind.

### Icon buttons
- **Shape:** 36px square, 8px corners (40px on touch). Quiet Ink at rest; Wash fill and Ink on hover or when expanded; on the rail the hover is Rail Hover.

### Inputs
- **Style:** Paper, 1px Strong Hairline, 8px corners, 9px by 12px padding, Body type, Quiet Ink placeholders.
- **Focus:** the border turns Ink with a 1px Ink ring. **Error:** a Signal Red border and ring.

### Rail
- **Ground:** Paper Rail with a 1px Hairline on its right edge, 280px wide. A 64px header holds the wordmark at `text-xl` 800, a link home, with the hide button at its right. While a left rail (the folder rail, or the editor's scene rail) is hidden, the screen's bar starts with the show-rail button at the far left, then the wordmark (`components/ShowRail.tsx`), so the wordmark stays on screen whichever way the rail is. "Folders" is a Label with a + (New folder) at its right. That + and the Folders section's New card on home are the only ways to make a folder, so home's bar carries only New project.
- **Rows:** Small type, 8px vertical padding, 6px corners, 1px gaps. A folder row has a chevron to expand its projects and a quiet count, set 4px in from the row's right padding so it ends where the + glyph does; project rows indent beneath it, their names 16px in from the folder name. Projects in no folder follow under a "Projects" Label, 24px below the folders, with their names level with the folder names. Both Labels carry a + at their right (New folder, and New project in no folder): 28px with 6px corners with a mouse, 36px to tap, hanging into the gap so the Label still sits 8px above its rows. With a mouse, each + fades in over 120ms while the pointer is over its section (the Label and its rows) or when it has keyboard focus. On touch it always shows. A folder row has its own + for a new project in that folder. It's 24px with 4px corners, in the count's place, and with a mouse it replaces the count while the row is hovered or focused. Touch leaves it out, because the folder page's New project does the same job. Each section shows a one-line `text-sm` note when it is empty.
- **Hover:** Rail Hover. **Current:** a white slip with the Rail Slip shadow, the name at 700.

### Cards
Projects and folders on home and the folder page.
- **Shape:** Paper, 1px Hairline, 10px corners, 14px by 16px inside.
- **Band:** a project card opens with a 10px band of one stripe per document, in revision order (White, Blue, Pink…), capped at nine; a project with no documents shows one plain Wash stripe; folder cards have no band.
- **Content:** the name in Title type (the full name as a tooltip), the description in Small Quiet Ink (two lines), then a foot pinned to the bottom under a Wash rule: on home a project's folder behind a 15px folder icon ("No folder" when it has none); a folder's project names in Ink; then the count (the number leading in Ink at 600 with tabular numerals, the unit quiet) and the activity, each wrapping whole.
- **Hover:** border to Strong Hairline with the Card Hover shadow. **Pressed:** Pressed Paper. **Focus:** the ring follows the 10px corners.
- **New:** a 2px dashed Strong Hairline card at least 120px tall, a plus beside the label in Body Quiet Ink, ending each grid.
- **Order:** most recently updated first, compared as times.

### Sheets
A document shown as its own first page, on its revision's paper.
- **Sheet:** the revision paper with its edge as a 1px border, 8px corners, the Sheet Rest shadow; the first fourteen written blocks that print, in Sheet type, laid out as the page is: each indent and width is the editor's ch measure as a share of the 60-character line (a cue 22 in and 38 wide, a parenthetical 16 and 24, dialogue and lyrics 10 and 35), headings, cues, transitions, shots and act breaks in capitals however they were typed, the first block at the top with no space above it, fading into the paper over the last 56px. With no revision it is Paper with a Hairline that darkens on hover.
- **Large:** the latest draft's sheet sets the script in Sheet Large with wider margins.
- **Empty:** "Nothing written yet", centred, in Small Quiet Ink.

### Revision stack (signature)
Home's latest draft as a fanned pile: its sheet on its revision paper, with the two drafts made before it lying underneath, each on its own colour, offset (8px by 6px at 1°, then 16px by 12px at 2°) with the Stack Under shadow. A first draft lies over its own next pages in its own colour. On hover the pile fans a little further over 220ms (`cubic-bezier(0.22, 1, 0.36, 1)`); reduced motion turns the movement off.

### Revision chip
A full-round pill, 28px tall, 12px side padding, Control type in Ink, on the revision's paper with its edge as the border. It names the draft's place in its project in the writer's terms ("2nd draft"), and the industry name ("Blue pages") shows on hover. It sits beside the strip on home and under each sheet on the project shelf, and only when the project holds more than one document, since a lone document needs no number. It belongs beside paper, where its colour has a page to match: a bar never carries a chip or any other pill, so the editor's bar says "2nd draft" in words.

### Revision strip
The project's drafts as a row of small pages, oldest first: 18 by 26px, 3px corners, each on its paper with its edge, 4px apart. The draft being shown takes a 2px Ink outline at a 2px offset. A document that couldn't be read is a hatched slot (Wash and Paper diagonals) with a dashed Strong Hairline edge. The chip and its caption follow, reading as one phrase: "2nd draft" on the chip, then "of 5 in Paper Boats" in Small Quiet Ink, and a lesson line beneath explains the ritual once. The strip appears only when a project has more than one document.

### Where you left off
Home's first section: the latest-edited draft of the most recently updated project with documents, chosen once all that project's documents have loaded (a Pressed Paper slab holds its place meanwhile; the section is left out when nothing is readable). The whole block is one link to the editor. Beside the revision stack: the name in Headline type, the project, folder and when in Body Quiet Ink, the description (three lines), the figures line and cast in Body, the strip with its chip and caption, the lesson line, then the ink Continue writing at 48px.

### Project shelf
The project page lists documents as sheets, last edited first; the latest (chosen once all have loaded) is larger, outlined in 2px Ink, and carries the ink Continue writing. Beneath each sheet: the name, an optional description (two lines, Small Quiet Ink), the figures line ("**5** pages · **16** scenes · **4:04** runtime"), the cast behind the two-person icon, when, and the revision chip. Loading and unreadable documents are Pressed Paper slabs with a Hairline, the name, and a one-line status. The project's board follows the drafts as its own sheet (see Board), and the shelf ends with a dashed New document sheet.

### Breadcrumb
Where the page sits, in the bar (`components/Bar.tsx`), the screen's actions always at the right. With the left rail open it starts the bar, at the left beside the rail. With the rail hidden, the bar starts with the show-rail button and the wordmark, and the trail moves to the centre: a three-column grid whose two sides share the leftover width equally, so it sits at the bar's true centre whenever it fits, and gives way, truncating, before the buttons do. Between the two places the trail slides with the rail, on the drawer's own timing (260ms on `cubic-bezier(0.16, 1, 0.3, 1)` as the rail opens, 200ms on `cubic-bezier(0.32, 0, 0.67, 0)` as it shuts), and the show-rail button and wordmark fade in over 200ms as the rail leaves; with reduced motion both simply move. each place above it as a `text-sm` Quiet Ink link (6px corners, Wash and Ink on hover, truncating at 14rem), a 14px drawn chevron between, then the page itself at 700 in Ink, marked `aria-current`. Folder and project pages start at Home. The editor has no trail: its bar names the script alone, and the places above open from the name (see Editor). Below 640px only the nearest place above stays, and it gives way (to no less than 88px) before the page's own name does; the bar then reads left to right, show-rail button, trail, actions, with no centring, and where there's a trail the wordmark leaves the bar to the rail's header, so the places keep their names. The project heading no longer repeats its folder, because the breadcrumb already names it.

### Page heading
The name in Display type, then its counts or activity in Body Quiet Ink 8px below, then the writer's description in Body at up to 65ch. On home the heading greets the writer by time of day and first name ("Good morning, Sam").

### Editor (`document/:id`)
The script page is unchanged: Courier Prime at industry metrics on white, with no frame; the white is the page.
- **Bar:** 64px, on the shared `Bar`. The show-scenes button and the wordmark at the left when the rail is hidden (which centres the name), then the document name (`text-base` at 700, the page's `h1`) as a button with a 16px Quiet Ink chevron (6px corners, Wash on hover), which opens a Float menu below it (10px corners, 288px wide) of where the script sits, as a tree: Home, the folder (a drawn folder) and the project (the drawn pages) as menu rows in Quiet Ink (Ink on hover), each 16px further in than the one above, then the script itself in Ink at 700, not a link, marked `aria-current` (`components/screenplay/PlaceMenu.tsx`; Escape, an outside click or tabbing out closes it), then which draft it is in words, "· 2nd draft" in Small Quiet Ink, never a chip (the industry name, "Blue pages", on hover; hidden below 640px and when the project holds one document), all on one line. The save status sits at the line's right end in Small Quiet Ink ("Updated at 09:21 AM"; Signal Red with a Retry link on failure); below 640px it shows only while saving or after a failure. Then the dot menu (a Float menu with 10px corners: Find, the way into the find card without a keyboard; Edit details; New draft, in a project only, the New document dialog titled New draft with the Name filled in from this script, a ticked Copy from “name” checkbox (18px, as Delete's option), and a Small Quiet Ink line under it saying whether it starts as a copy or blank and which draft it becomes ("the project’s 3rd draft", in words, not a chip); History, a wide dialog listing the current version and then the kept ones by day beside a read-only page of the chosen one, with Restore this version, the list and page taking turns on a phone. A Show changes select above the page (Since the version before, the default; Compared with now, for a kept version; Off) marks what that version changed since the one before it, or what restoring it would do to the current script, opening at the first change and summed up above it ("84 words added, 12 words removed since Today, 3:42 pm", or "Restoring it brings back 12 words and takes out 84 words"), marked without colour: added words underlined in Ink on Wash, removed ones struck through in Quiet Ink, and each changed line starred just past its right edge, as revised pages are; Export (also ⌘P), a dialog of two rows, Download PDF and Download Fountain, each with a line on what it's for and a 20px download icon at its right in Quiet Ink (Ink on hover); a row downloads at once, so Cancel is the dialog's only button; it opens with the focus on the dialog itself, so neither row looks chosen, and Tab reaches them; the dialog stays up while the PDF is made: its row reads "Making the PDF…" with an 18px spinner in the icon's place, Fountain dims to 55% and neither row takes hover; if it fails, the row's line turns Signal Red and says so, and the row takes the focus back for another try; closing the dialog meanwhile drops the PDF; then, under a Rule divider, Delete) and show-project.
- **Scene rail:** the wordmark header, then a segmented control (Scenes, Characters) and the filter field. Scene rows are a grid of an 18px right-aligned number, the location in Small, a 60px Int/Ext and time column and a 32px screen time ("0:15"), with Meta for everything but the location. Hover is Rail Hover; the current scene is a white slip with only its location bold, and it opens to show the scene's first line of action (Small, Ink, two lines) and its cast behind a 14px two-person icon. Act breaks sit among the scenes where they're written: a row 12px below the scene before it with the act's name as a Label in title case ("Act One", "Cold Open") and the act's screen time in Meta, which jumps to the break; END OF ACT gets no row, and a filtered list leaves the acts out. A quiet "New scene" row ends the list, a footer states the count, and the account menu closes the rail, as it does the folder rail. Character rows put the name at 700 over its counts in Meta, with a chevron that expands its scenes on a 1px hairline rail; "In scene 4" and "Everyone else" are Labels.
- **Segmented control:** a Rail Hover track with 3px inset and 10px corners; 32px segments in `text-sm` at 600, Quiet Ink; the selected one a Paper chip with the Segment shadow.
- **Filter field:** 36px, Paper, a Strong Hairline, 8px corners, a search icon, `text-sm` text; focus turns the border Ink with a 1px Ink ring; Escape clears.
- **Select:** 36px, Paper, Strong Hairline, 8px corners, a drawn chevron, `text-sm`; the border turns Ink on hover.
- **Project rail:** 300px, the project name (`text-base` at 700, linking to the project) in its header, a "Documents" Label with the count, then a card per document 8px apart: a 10px band in the document's revision paper, the name (`text-base`, Title weight), an optional description (two lines), and "Updated …" with "Blue pages" opposite it in Small Quiet Ink. The open document's card is outlined in Ink (Current Card Ring).
- **Status bar:** a Float surface 48px tall with 12px corners at `text-sm`, saying where the caret is in the script: the page out of the whole ("p. 12 of 48", from 640px, with "About 48 pages, 9,214 words" on hover), the element select, the scene out of the whole ("Scene 4 of 31"; "Opening" before the first heading; the total from 640px), running time in tabular numerals, and a button that collapses it, remembered per viewer. Collapsed, the bar keeps only the page ("p. 12 of 48", on phones too) and the button, its arrow turned to expand. The page holds its place while the rest opens and shuts beside it: the middle sits in a grid column sliding between 0fr and 1fr over 240ms on `cubic-bezier(0.16, 1, 0.3, 1)`, fading with it, clipped as it goes, and inert while shut; reduced motion switches at once. With a mouse, each element in the select carries its shortcut after an em space ("Action ⌥⌘2", "Ctrl+Alt+2" off a Mac), so the menu teaches the keys; the select sizes to its longest option. Pages are an estimate at 55 lines a page, the same one the project sheets count.
- **Help:** a 40px round Float button opening the keyboard reference in a Float popover (`text-sm`, keys as Wash caps with a Hairline, "Keys" and "Elements" Labels).
- **Selection:** the script is one document (ProseMirror), so text selects across blocks as anywhere, mid-line to mid-line included, in the world's selection colour; ⌘A selects the whole script, a triple-click selects a block's text and further clicks keep it. Copying gives other apps Fountain and pastes back into Storia with every element; plain text from elsewhere pastes in as a block of action per paragraph. ⌘Z and ⇧⌘Z undo and redo everything, typing and changes across blocks alike.
- **Find and replace:** ⌘F, or Find in the dot menu, opens a Float card at the desk's top right, 416px wide with 12px corners and 12px padding (the desk's width less 16px each side on a phone). It always opens as find alone, one row: a chevron that shows the replacing (pointing right, turning down over 160ms when open, as an expanded icon button on Wash), the Find field with the count inside its right end in Small Quiet Ink ("3 of 12", "12 matches" when none is selected, "No matches"), then 32px previous, next and close icons. Expanded, set in to line up with the Find field: a Replace with field, then a foot, as a dialog's, with a Whole words only checkbox at the left (18px, as New draft's, remembered while the editor is open, and holding only while it shows, so find alone always matches parts of words) and Replace and Replace all as secondary buttons at the right. Closing it folds it back to find alone for next time. It's a tool beside the page, not a dialog, so with a mouse its fields and buttons are a size down from the dialogs' (36px, Small, buttons at 600); touch keeps 40px. Typing, stepping and replacing scroll the page to the match: one out of sight glides to the middle of the page (the browser's smooth scroll; a jump with reduced motion), with the lines around it, and one already in sight stays put. While it's open, the caret scrolled to while writing stops below the card too (100px from the desk's top for find alone, 200px expanded). Matching ignores case and finds parts of words ("walk" in "walking"); Whole words only keeps "Sam" to "Sam" and "Sam's", not "Samantha", for renaming a character. A replacement takes the match's capitals, so renaming a character changes the cue in capitals and the action as written. On the page every match sits on Wash and the selected one is ringed in 1.5px Ink: no highlight colour, by the Revision Paper Rule. Return and Shift+Return (or ⌘G and Shift+⌘G) step round the matches; Return in Replace with replaces the selected one and moves on; each replace, and Replace all, is one step for undo. Escape closes it, back into the script with the last match selected.
- **Character autocomplete:** a Paper list under a cue, names in the script's capitals in Ink, Wash on the active option.

### Account menu
It sits at the foot of the folder rail, under a Hairline, on every screen that has it, and at the foot of the editor's scenes rail, after its count. It's a rail row with the writer's name alone (Small at 700, truncated) and a dots icon; the email is in Settings. It opens upward as a Float surface with 10px corners, the rail's width less 8px each side: Settings and Log out as menu items (10px by 16px, Wash hover, 40px on touch), then the plan and version in Small Quiet Ink under a rule ("Version 0.1.0 · a1b2c3d": the release, then the build's commit). Settings opens from Shell, so it works from any of those screens; in the editor it opens over the script.

### Update prompt
When a newer build has been deployed, a Float note appears centred 76px from the top of every screen (12px below the 64px bar), with 12px corners, 16px left padding and 8px right: "A new version of Storia is ready." in Small Ink, a 32px ink primary Reload, and a 16px close icon (Not now) that hides it until the next deploy. It never reloads by itself, so the editor's unsaved-work warning still applies.

### Dialogs and Settings
The New folder, project and document dialogs, the Edit folder, project and document dialogs, and Settings are native modal `<dialog>` elements in Revision Pages (`.sw.sw-rev`): a Float surface with 12px corners, at most 440px wide (480px for Settings), 24px side padding, over a 20% black backdrop that closes it; Escape closes it and focus returns to the opener. The title at `text-lg` 700, labelled 40px inputs (a Description label ends in "(optional)" in Quiet Ink), then Cancel and the ink primary right-aligned. New document also offers "Import a script (optional)": a secondary "Choose a file" button with "Final Draft (.fdx) or WriterDuet (.wdz)" beside it in Quiet Ink `text-sm`, which, once a file is read, becomes a 40px ruled row with the file name (`text-sm` 700), "N scenes · about N pages" in Quiet Ink and a close icon to remove it; an empty Name takes the file's name. A file that can't be read shows its message where a failed submit would. A failed submit shows its message inline in Signal Red at `text-sm`; the named field takes focus. Settings lists the account as a ruled list (a 120px column of `text-sm` Quiet Ink terms, `text-base` values, and the row's action at its end) with "Not set" or "Couldn't load" rather than loading forever. Name and Password carry an action, Edit and Change, as underlined ink words in `text-sm` 700, like the signed-out screens' links; it opens the row in place into a small form (labelled 40px inputs, first and last name side by side from 420px; current and new password), with its error in Signal Red under it, then Cancel and an ink Save name or Change password ("Saving…" while it writes). Closing it hands the focus back to the action, and a line in Small Quiet Ink under the list says what changed ("Your name is changed."). Email has no action: the beta's invitation is for that address. The dialog scrolls when it's taller than the window less 16px each side. Under it, Script holds what exported scripts carry, each written as it's chosen with its result said in a Small Quiet Ink line ("PDFs will be on A4."): Title page author, a 40px input whose placeholder is the account's name, saved on leaving it or on Return; Paper, the segmented control (US Letter, A4) as a radio group, 240px wide; and Number scenes in the PDF, an 18px checkbox with a Small Quiet Ink line under its label. Each control carries a Small Quiet Ink hint under it. Export's PDF row adds how the PDF is set ("A4, scenes numbered."). Last, Your scripts: a line on what the export holds, then a secondary Export all scripts, which reads "Exporting…" with a 16px spinner while it gathers the drafts and then downloads the ZIP at once, saying in Small Quiet Ink what went into it ("Exported 12 scripts from 3 projects."). Under a Rule divider, an ink underlined "Delete account…" with a Small Quiet Ink line saying it deletes everything for good. It opens a confirmation in the shape of Delete's: "Delete your account?" at `text-lg` 700, then in Ink what goes with it, counted once it's read ("Your account goes, with 3 scripts and their history, 2 projects and their boards, 1 folder."), that it can't be undone and that Settings can export a copy first, then a Your password field, with Cancel (focused on arrival) and an ink "Delete account" ("Deleting…" while it works). A wrong password marks the field and says so in Signal Red; after deleting, the writer is signed out and lands on the landing page.

Edit folder, Edit project and Edit document are the New dialog started from what's there: the same Name and Description (optional) fields, filled in, titled "Edit folder", "Edit project" or "Edit document", with Cancel and an ink Save ("Saving…" while it writes). Edit never offers Delete: deleting is its own item in the same dot menu, so changing a name never sits beside the way to lose everything. Edit project adds a Folder select (40px, "No folder" first, then the folders by name), which moves the project. Edit document adds a Project select (40px, your projects by name, grouped under their folders' names with those in no folder last), which moves the document; its revision colour then follows its place among that project's drafts. A rename or move reaches every copy at once. Editing details doesn't count as writing, so it doesn't move anything up the activity order. Folders, projects and documents are edited and deleted through a dot menu (`ActionMenu`): Edit details, then Delete under a Rule divider, in a Float menu with 10px corners. It sits on the folder and project pages' bars, in the editor's menu, and on the folder cards on home, the project cards on home and the folder page, and the documents on the project shelf. On a card or sheet it's a 36px paper dot button in the top right corner (8px in on a sheet; on a card 10px in and 14px down, clear of the band, with the name kept 40px from that edge), Hairline-bordered, fading in over 120ms while the sheet is hovered, the button has focus or its menu is open (always shown on touch); its menu opens below it, right-aligned.

Delete opens a confirmation: "Delete “Paper Boats”?" at `text-lg` 700, then what goes with it in Ink at `text-base` (a folder's projects stay, moving to no folder; a project takes its documents; a document's later drafts move up a colour) and that it can't be undone, then, for a folder holding projects, an unticked checkbox (18px, ink accent, `text-base` label) to "Also delete its 3 projects and their 7 documents", with Cancel (focused on arrival) and an ink "Delete folder", "Delete project" or "Delete document" ("Delete folder and projects" once the box is ticked) ("Deleting…" while it writes). Cancel closes it and nothing changes. A failure shows inline in Signal Red and keeps the dialog. After deleting, the page goes to where the thing lived: a deleted folder to home, a deleted project to its folder (or home), a deleted document from the editor to its project.

### Loading and load errors
Both carry `.sw.sw-rev`. Home, folders and projects share one frame (`Shell`), so moving between them never redraws the rail. It marks the destination at once, and its folders survive a trip into the editor and back. A screen change never passes through an empty frame. Screens start from what the tab has already seen, so most of them draw their content on the first frame. When one has to load, the previous screen stays up and can't be clicked, for 300ms at most, and after that the next one shows as its skeleton, never a blank frame. The swap itself is immediate, with no dissolve, so two screens never show through each other. The bar holds still, and only the content under it settles in, over 200ms with a 4px drop (`.sw-screen-in`), or a 150ms fade with reduced motion. The editor arrives on its skeleton: every arrival, and every switch to another document, shows the editor's skeleton for 150ms even when the script is already to hand (longer if it's still loading), then the page settles in over it. Switching documents from the project rail settles the new page too. A loading screen is its own skeleton (`components/Skeletons.tsx`): home's greeting, stack and cards, a folder's heading and cards, a project's heading and shelf of pages (the latest larger), and the editor's rails as they'll open, its bar and a page on the desk, each page sketched in the script's rhythm with screenplay indents. Bones are Wash shapes (Rail Hover on the rail) with 6px corners (3px for script lines) on Paper sheets and cards that keep their Hairline edges, and they share one sweep: a faint white band fixed to the viewport crosses every bone together once every 1800ms, held still with reduced motion. They show at once, with no delay, and the content replaces them in place with the screen's usual settle. Before any script has loaded, `index.html` paints the opened screen's skeleton the same way, with the same bones, paper and sweep, so a reload shows the screen's shape from its first frame: the editor's rails as they were left, its bar and a page at the editor's metrics; for home, a folder or a project, the rail, a heading and cards; for the signed-out screens, the rail's paper tint. React's skeleton then takes over without a visible change. The page flip (`components/PageFlip.tsx`) remains only for a wait with no skeleton, and waits 350ms before fading in (`.sw-wait`), so quick loads show nothing at all. When the content arrives, it settles in with `.sw-enter`: a 260ms fade with a 6px drop on `cubic-bezier(0.16, 1, 0.3, 1)`, like a page coming to rest (a 160ms fade only with reduced motion). It is used once per screen, on the main column, the editor, the signed-out card and a load error, and never on sections inside a screen. The page flip is the logo's stack of revision pages at 56px, in the favicon's units: the front sheet, with the S and its Ink edge, turns over its left edge like a script page (the S leaving as it goes edge-on, so its back is plain paper) and fades, while the pages behind step forward from 18° to 9° to the front, their edges turning Ink as they arrive, and a new one fades in at the back, in the revision order (white, blue, pink, yellow), one page every 600ms. Each loop starts on the logo exactly. With reduced motion the logo stands still and breathes between full and 45% opacity every 2400ms. The spinner, a 22px Hairline ring with one Quiet Ink arc turning every 800ms (2400ms with reduced motion), stays for small waits inside a dialog or a button. After 12s either one adds a quiet line and a plain Try again, over a skeleton as a Float note 96px from the top. A load error is centred at most 384px wide: the title at `text-lg` 700, the reason in Quiet Ink, then an ink Try again and a plain Log out, or Go home when the thing wasn't found.

### Board (`project/:id/board`)
The project's story on cards, under the Shell like the project page. The bar has the breadcrumb (Home › folder › project) ending in "Board", then a secondary Set up (two drawn sliders) that opens a Float menu of Acts, Properties and Groups, and a secondary New card (icons only below 640px); keeping the bar to two buttons lets the breadcrumb sit at its centre while the rail is hidden. New card makes a blank card at the end of its act (in the group being shown) and opens its page at once with the caret in the title. With acts, the board is laid out act by act, top to bottom: cards in no act first under "No act" (shown only when it holds cards), then each act in the board's order under its name as a Section heading with its count, each act's grid ending in a dashed "New card in Act One" that starts the card there (96px tall while the act is empty). A board without acts is one unnamed run of cards. A filtered board leaves out acts with none of the group's cards. Cards are numbered straight down the board, act by act. The board sits among the project's documents as a thing of its own, never a draft: on the project shelf it follows the drafts (before New document) as a small sheet on the rail's neutral tint, its first eight cards sketched as white slips two to a row (titles at 600, four lines, in an exact miniature size like the sheets' Courier) fading out at the foot, with "Board" and the drawn four-card icon beneath, then its counts ("6 cards · 1 group", or an invitation when empty) in Small Quiet Ink. In the editor's project rail it's a view of its own: a segmented control under the rail's header (Documents, Board, remembered per viewer) switches the list of drafts for the board, so the plan sits beside the page. There the cards run in story order, under Label act headings with counts when the board has acts (each act ending in a 40px dashed "New card in Act Two"), as rail cards (title in Title weight, the number at the right in Small Quiet Ink, three lines of text, the links line and Wash tags), with the group filter as 28px pills above them; a card opens its page as a side peek (see Card page), a 48px dashed New card follows (which opens the new card's peek), then an "Open the whole board" row. The page heading is "Board" over "12 cards in 3 groups" (or, empty, "Plan the story on cards before you write it, or beside it"). With groups, a row of 32px filter pills follows, 8px apart: Paper with a Strong Hairline, `text-sm` 600, the count in Quiet Ink tabular numerals; the one showing is solid Ink with white text, so the choice reads without colour. Cards share the folder page's grid (256px minimum, 16px gaps): a Card at least 156px tall with the title in Title weight (two lines), its number in the whole story at the top right in Small Quiet Ink (a filtered board keeps each card's real number), the text in Small (six lines, line breaks kept), and its groups at the foot as 24px Wash tags with 6px corners. Groups are never colour-coded: the Revision Paper Rule keeps colour for drafts. The grid ends in a dashed New card ("Add the first card" on an empty board, "New card in this group" while filtered, which starts the card in that group). Dragging a card onto another puts it in that card's place and act: the dragged card fades to 40%, and the one under it takes a 1px Ink ring; dropping it on an act's New card tile (which turns Ink) puts it at the end of that act. The card's page is the keyboard and touch way to move it, through its Act and Place rows.

A card's tile shows the title (or "Untitled" in Quiet Ink), the number, six lines of its body's text, then a Small Quiet Ink line of its links ("2 scenes · Tom, Maya") and its tags: its select, multi-select, date and ticked values in the board's property order, then its groups, all as the same Wash tags.

**Card page (`project/:id/board/:card`).** A card opens as a page of its own, a column at most 760px wide under the bar (breadcrumb Home › folder › project › Board › the card, then previous and next card chevrons). A Small Quiet Ink line ("Card 4 of 7", the save state, "Saving…", "Saved" or Signal Red "Couldn't save" with Retry, and a 36px trash icon) heads it. The title is a borderless field at `text-3xl` (`text-4xl` from 640px) 700 that grows with what's typed, "Untitled" in Strong Hairline when empty; Enter moves into the body. Then the card's details as rows, Notion's way: a 120px Small Quiet Ink label (92px on phones), then the value, 36px tall, under which a Rule closes the block: Act and Place as borderless 600 selects that take Wash on hover; Groups as the 28px filter pills (ink when the card's in it) with a quiet "+ New" that opens a 32px field; Scenes and Characters as Wash chips with a 24px close button each (a scene chip reads "Sc. 12 · Station Cafe", with the draft's name when the project has several, and opens the editor at that scene; one no longer in the script is italic Quiet Ink "No longer in the script"), each with a quiet "+ Link a scene" or "+ Add a character" select (scenes grouped by draft); then the board's properties, each as its type asks (a select with Empty, its options and New option; multi-select pills with + New; a borderless text or number field that takes Wash on hover and an Ink border while typed in, saved on leaving it or Enter; a date field with a clear button; a checkbox), and a quiet "+ Properties" ("+ Add a property" before there are any) that opens Properties. Title and body are saved 600ms after typing rests, and when the card or page is left; details are saved at once.

The body is a small rich document (ProseMirror), set in Figtree at `text-base` with a 1.65 line height and no focus ring, at least 40% of the viewport tall. It holds paragraphs, headings (`text-2xl`, `text-xl`, `text-lg` at 700), bullet and numbered lists that nest with Tab, checklist lines (an 18px ink checkbox; a ticked line in Quiet Ink, struck through), quotes (a 3px Ink rule on the left), bold, italic and strike. It takes Notion's shortcuts at the start of a line ("# ", "## ", "### ", "- ", "1. ", "[] ", "> "), ⌘B, ⌘I and ⇧⌘X, Shift+Enter for a line break, and "--" for an em dash; Enter on an empty checklist line or Backspace at the start of a heading or checklist line turns it back into a paragraph. Empty, it says "Write anything. Type # for a heading, - for a list, [] for a checklist" in Quiet Ink.

In the editor, a card opens as a side peek instead: a Paper panel from the right edge, the full height, at most 640px wide, with a Hairline edge and a soft shadow over the dimmed page, holding the same page under a 56px bar (a collapse icon to close it, and "Open as page"). Escape or a click on the dim closes it. A scene link in it in the same draft closes it and moves the editor to that scene. The scene list marks a scene some card links to with a 12px board icon after its location, and the current scene's detail names the cards ("The confrontation") behind the same icon.

Properties opens a 560px dialog: a line under the title, then each property as a Hairline box with 10px corners (its name in an input, its type in Small Quiet Ink, earlier and later chevrons, and a close icon), a select property's options listed under it as 32px inputs with their card counts, a close icon each and a New option field. Below, New property with a type select (Select, Multi-select, Text, Number, Date, Checkbox) and a secondary Add, and a quiet "+ Add Status (Idea, Outlined, Drafted, Done)" until the board has a Status. Every change is written as it's made, so the dialog closes with one ink Done; taking away a property or option that cards use first asks in place ("Remove Status and its values on 4 cards?", Keep focused, an ink Remove).

Acts opens a 480px dialog: one line under the title, then a row per act in order (its name in an input, its card count, 36px earlier and later chevrons, disabled at the ends, and the close icon that strikes it through with an Undo), then New act with a secondary Add, then "Fill in from a draft's act breaks": a select of the project's drafts that adds each act the draft opens (in title case, skipping END OF ACT breaks and acts already there), with a status line saying what it added. Save applies it all at once; a removed act's cards move to No act. Groups opens a 440px dialog: one line under the title says what groups are for, then a row per group (its name in an input, its card count in Small Quiet Ink, a 36px close icon that strikes it through with an Undo), then New group with a secondary Add. Save applies it all at once, and a removed group's cards stay where they are.

### Landing page (`/`)
`index.html`, static HTML in the world's tokens and classes (`src/landing/landing.css`, `lp-` classes), on white in a 72rem column with the usual 16px and 32px insets. A 64px bar holds the wordmark and a default Log in button. The hero sets the headline in Display at `text-5xl` from 640px (the only place above `text-4xl`), balanced, a `text-lg` Quiet Ink lead, then the ink primary at 48px (Log in, while Storia is in a closed beta and nothing links to sign-up), and one `text-sm` line under it that says so; beside it the revision stack, a draft's first page in Courier at 12px on Pink over Blue and White, with the strip and chip under it. Sections follow, each under a Hairline rule, 72px apart (96px from 900px), text beside its picture from 900px: the elements and their keys beside Courier lines, the nine papers in order, cards in acts on the rail's paper, and what opens and saves. The page ends on the rail's tint with the same ink primary, a screen away from the first, so each view still has one; then a footer of text links. Every picture is drawn from the world's own pieces, never a screenshot, and states nothing the app doesn't do.

### Signed-out screens
Log in, create account and page not found (`AuthCard`) sit on the rail's paper tint: the wordmark at `text-4xl` 800 in ink, centred 32px above one white page (12px corners, a Hairline Under Hover border, at most 420px wide, 24px side padding, 32px from 640px) with the next two revisions, blue and pink, fanned beneath it (translated and turned by a degree or two, less on phones). The title at `text-2xl` 700, labelled 40px inputs 16px apart, then one ink primary at full width, 48px tall. Errors show inline in Signal Red at `text-sm`; the named field takes focus and a Signal Red border; an unticked terms box takes a 2px Signal Red ring. A `text-sm` Quiet Ink line sits 40px below with an ink text link, underlined in Hairline Under Hover and turning ink on hover. The Terms of Service and Privacy Policy use the same tint and wordmark over one wider white page (at most 720px, 40px side padding from 640px) set for reading: the title at `text-2xl` 700, sections at `text-lg` 700 with 28px above, Body text at 1.65 line height, and links underlined like the text link.

## Do's and Don'ts

### Do:
- **Do** give each document its revision colour by creation order, White first, and show it only as paper: sheet, band stripe, chip, strip page.
- **Do** make the one primary action on a surface solid Ink with white text.
- **Do** mark the current item in Ink: a white slip on the rail, a 2px Ink outline on the strip and shelf.
- **Do** set interface text in Figtree at Tailwind's standard sizes, `text-sm` at the smallest (`text-xs` only for Meta in the editor's scene rail).
- **Do** keep Courier Prime for the script and its miniatures, and keep the script's own sizes in the editor.
- **Do** use 8px corners for controls and sheets and 10px for cards and menus.
- **Do** draw icons as single 1.4px strokes on a 24px grid in the current text colour.
- **Do** add `.sw-rev` beside `.sw` when a surface joins this world, and read the tokens through the variables rather than restating hex values.

### Don't:
- **Don't** use a revision colour as text, a button fill, a link or an icon colour, or to code anything other than a draft's place in the order.
- **Don't** add another accent colour; the previous world's purple is retired.
- **Don't** tint the rail cream or with a revision colour.
- **Don't** set interface text at an arbitrary pixel size, or below `text-sm` outside the scene rail's Meta; only the script page and the sheets' miniature script keep exact sizes.
- **Don't** set interface labels in uppercase with wide tracking, or add eyebrow labels above headings.
- **Don't** put shadows on the rail, the bar, headings or rules.
- **Don't** put a pill (a revision chip, a tag, a status badge) in a bar or header; say it in words, in Quiet Ink.
- **Don't** use Courier Prime for interface text, or Figtree inside the script.
