# Design

The design system for Yash Pandey's portfolio. The source of truth for the look is the
finalized mockup in `yash-pandey-portfolio/index.html`; the live implementation is
`src/app/globals.css` plus the components in `src/components/`.

## Character

Minimal, light, typographic. Black text on an off-white page with a faint, rotated dotted
grid. One sans-serif family does everything. Content sits in roomy full-width rows with a
small label at the side, separated by hairlines. Colour is used almost nowhere: a single
green accent marks "current" and "active" things. The one playful element is a football
that drops through the page as you scroll and can be kicked.

Rules of thumb:

- Hierarchy comes from size and weight, never from colour.
- Whitespace is generous; sections breathe (96–160px vertical padding).
- Green is an accent only. Never use it for body text or large fills.
- No shadows except the faint one on the contact card and the header once scrolled.

## Colour

| Token / value | Use |
| --- | --- |
| `--ink` `#000000` | Primary text, headline, primary button, nav |
| `#fbfbfb` | Page background |
| `#e1e1e1` | Background dot grid |
| `--bg` `#ffffff` | Cards (contact), scrolled header (92% opacity), timeline dots |
| `#3a3a3a` | Long-form paragraph text, contact copy |
| `#444444` | About columns, timeline role |
| `--mute` `#5c5c5c` | Section labels, dates, skill group names |
| `#9a9a9a` | Secondary half of the about headline |
| `#bdbdbd` | Inactive timeline dot border |
| `#c8c8c8` | Link underline at rest |
| `--line` `#e6e6e6` | Hairlines: section borders, header divider, card border, timeline rail |
| `#f3f3f3` / `#fafafa` / `#f0f0f0` | Hover fills (icons, secondary button, copy button) |
| `#2f8a4e` | Accent green: current timeline dot, skill arrows |
| `#dff0e3` | Accent tint: highlighter under emphasis, "Now" tag, dot halo |
| `#1f6b38` | Text on the accent tint ("Now" tag) |
| `#0a8a4a` | Focus ring |
| `#357a48` `#3f8a55` `#5aa06a` | Grass blades (canvas only) |
| `#161616` | Football panels and outline (canvas only) |

Light mode only (`color-scheme: light`).

## Typography

Font: **Instrument Sans** (400, 500, 600, 700), loaded with `next/font/google` as
`--font-instrument-sans`. Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
Base: 16px / 1.5, antialiased.

| Role | Size | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- |
| Hero headline (`h1`) | `clamp(30px, 3.47vw, 50px)` | 700 | -0.016em | 1.25 |
| About headline (`.big`) | `clamp(28px, 3vw, 44px)` | 600 | -0.025em | 1.2 |
| Contact title | `clamp(28px, 2.6vw, 36px)` | 600 | -0.02em | 1.15 |
| Name (hero) | 32px (24px mobile) | 400 | -0.02em | 1.1 |
| Timeline company (`h3`) | `clamp(22px, 2vw, 28px)` | 600 | -0.02em | 1.3 |
| Wordmark `yash.` | 25px (22px mobile) | 700 | -0.04em | 1 |
| Nav links | 18px (15px mobile) | 600 | -0.01em | 1 |
| Hero meta (role) | 18px (15px mobile) | 400 | -0.01em | 1 |
| Skill items | 18px | 500 | — | — |
| Body / about columns | 17px | 400 | — | 1.75 |
| Button | 17px (16px mobile) | 600 | -0.01em | — |
| Section label | 15px | 500 | 0.01em | — |
| Dates | 15px, tabular numbers | 400 | — | — |
| Skill group name | 14px | 400 | — | — |
| Tag ("Now") | 13px | 600 | 0 | — |

Text is lowercase in the nav, labels and skill group names (`work`, `about`, `experience`,
`languages`). Headings and copy use normal sentence/title case.

## Layout

- Horizontal page padding: `--pad: clamp(20px, 5.56vw, 80px)`. There is no max-width
  container; rows span the full width and content caps itself (`max-width` 720–1100px
  on text blocks).
- **Section row** (`.sect`): two-column grid — a `minmax(150px, 220px)` side column with
  the label, then the content. Gap `clamp(24px, 6vw, 96px)`, padding
  `clamp(96px, 11vw, 160px)` vertical, `1px` top border in `--line`. The label is sticky
  at `top: 110px`. Below 900px it collapses to one column and the label stops sticking.
- **Section label** (`.label`): muted 15px text preceded by a 28×1.5px rule in the same
  colour.
- Anchors scroll smoothly with `scroll-padding-top: 90px` to clear the fixed header.
- Breakpoints: 900px (section rows, skills grid → 2 columns), 760px (contact card stacks),
  700px (header, hero), 600px (timeline and skills → single column).

## Components

### Header
Fixed, full width, transparent at the top (42px top padding). After 20px of scroll it
gets the `down` class: 14px top padding, white at 92% with a 10px backdrop blur and a
1px `--line` bottom shadow. Left: `yash.` wordmark. Right: `work`, `about`, `contact`
(44px apart, hover to 60% opacity), then a vertical hairline and GitHub / LinkedIn /
Twitter icon buttons (36px square, 8px radius, `#f3f3f3` on hover). Social icons hide
below 700px.

### Hero (`#home`)
Full viewport height (`max(620px, 100svh)`), content centred as a fit-content block.
Avatar (80px, 64px mobile) beside the name and "Founding Engineer at [QwikBuild logo]".
Then the two-line headline (the line break is dropped on mobile). Then two pill buttons,
52px tall (48px mobile), 1.5px black border:
- Primary: black fill, white text, arrow icon that nudges 3px right on hover.
- Secondary: transparent, `#f3f3f3` on hover.

Each headline word is its own `.w` span so the football can jolt it.

### About
A large two-tone headline (`.big`): black first sentence, `#9a9a9a` second. Below it,
copy in CSS columns (`columns: 2 320px`, 56px gap). Emphasis (`em`) is upright, 600 weight,
black, with a green highlighter underlay (`linear-gradient(transparent 62%, #dff0e3 62%)`).

### Experience timeline (`.tl`)
Each entry is a three-column grid: date (200px), a 24px rail, then company and role.
The rail is a 1.5px `--line` vertical line; each stop is a 13px circle with a 2px `#bdbdbd`
border on white. The current role (`.now`) has a filled green dot with a 5px `#dff0e3`
halo and a green "Now" pill after the company name. Below 600px the date moves under the
company.

### Skills (`.kit`)
A definition list in a 3-column grid (2 below 900px, 1 below 600px). Group name in muted
14px, indented 30px; items at 18px/500 preceded by a green `→`.

### Contact card (`.touch`)
Centred, fit-content white card: 1px `--line` border, 22px radius, padding
`clamp(24px, 3.4vw, 52px)`, shadow `0 1px 2px rgba(0,0,0,.03), 0 8px 24px -12px rgba(0,0,0,.06)`.
Title and short copy on the left, email chip on the right (stacks below 760px). Links in
the copy are bold and black with a `#c8c8c8` underline that turns black on hover.
Email chip: 12px radius, mail icon, address, and a "Copy" button that reads "Copied" for
1.6s after copying.

### Football and grass
A fixed, full-screen `<canvas id="field">` above the content (`pointer-events: none`).
The ball drops from the top, bounces on the hero line holding "instruct", then rests on
the first line of each section (about headline, first company, first skill row, contact
title) and drops to the next one as each section scrolls past. At the bottom of the page
it lands on a strip of swaying grass drawn in three greens; the `.turf` spacer (72px)
reserves room for it. A "kick me" hint bobs above the ball until it is first tapped.
Tapping near the ball kicks it. With reduced motion the ball starts at rest on the about
section and nothing sways.

## Motion

- Transitions are short: 0.2s for hovers, 0.3s for the header state change.
- Headline words spring back with `cubic-bezier(.3, 1.7, .5, 1)` over 0.5s after a hit.
- `prefers-reduced-motion: reduce` turns off all CSS animation and transition.

## Accessibility

- Focus ring: 2px solid `#0a8a4a`, 4px offset, 4px radius on every link.
- Decorative SVGs and the canvas are `aria-hidden`; icon links carry `aria-label`.
- Sections have `aria-label`s; the experience list is an ordered list, skills a `<dl>`.
