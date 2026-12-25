# Sift design system

The rules for the Sift dashboard and admin console. Follow this file when you build or change a screen.
The values are self-contained, so you can also copy them into another project.

- **Stack:** Next.js, Tailwind CSS 4, shadcn-style components on Base UI, Lucide icons, `next-themes`
- **Tokens:** `src/app/globals.css`
- **Primitives:** `src/components/ui/`
- **Dashboard components:** `src/components/dashboard/`

The marketing pages share the tokens but have their own layouts, larger type and square-edged sections. They are not covered here.

## 1. Principles

1. **Quiet surfaces, one accent.** White or charcoal surfaces, hairline borders, one green. If everything is green, nothing is.
2. **Small label, large value.** Tiny uppercase mono labels paired with large, medium-weight numbers. This is the signature of the product.
3. **Flat, then soft.** Structure comes from 1px borders and spacing. Corners are generous. Shadows appear only in dark mode.
4. **Show real data only.** Never fill an empty screen with sample numbers or people. Show zero, a dash, or a sentence.
5. **Colour never works alone.** Every coloured mark also has a word or a number next to it.

## 2. Colour

Use the token, never a hex value, in components.

| Token | Light | Dark | Use for |
|---|---|---|---|
| `background` | `#ffffff` | `#171717` | Page, sidebar |
| `card` | `#ffffff` | `#222222` | Cards, tables |
| `foreground` | `#000000` | `#f5f5f5` | Main text, values |
| `muted` | `#f4f4f4` | `#262626` | Hover, icon tiles, neutral badges, chart tracks |
| `muted-foreground` | `#6b6b6b` | `#a3a3a3` | Labels, hints, timestamps, inactive nav |
| `primary` | `#38835e` | `#6ec89a` | Active nav, main button, positive badges, chart marks |
| `primary-foreground` | `#ffffff` | `#08301c` | Text on `primary` |
| `accent` | `#e8f6ee` | green at 16% | Soft green fill, WARM badge |
| `accent-foreground` | `#2f7a56` | `#c8edd9` | Text on `accent` |
| `destructive` | `oklch(0.52 0.22 27.3)` | `oklch(0.704 0.191 22.2)` | Errors, suspend and delete actions |
| `border` | `#e8e8e8` | white at 10% | Card edges, dividers |
| `input` | `#e8e8e8` | white at 12% | Field borders |
| `ring` | `#38835e` | `#6ec89a` | Focus |

### Contrast

Text needs at least 4.5:1 against its background. Current values:

| Pair | Light | Dark |
|---|---|---|
| `primary-foreground` on `primary` | 4.59 | 7.17 |
| `primary` on `card` | 4.59 | 7.87 |
| `muted-foreground` on `card` | 5.33 | 6.31 |
| `muted-foreground` on `muted` | 4.85 | 6.00 |
| `accent-foreground` on `accent` | 4.67 | 9.03 |

Light `primary` is close to the limit. Don't lighten it, and don't put `primary` text on `muted`.
Don't add opacity to text colours, such as `text-muted-foreground/70`: it drops below the limit.

### Meaning

| Meaning | Style |
|---|---|
| Hottest, new, connected, current | `primary` fill |
| Middle of a scale | `accent` fill |
| Neutral, off, done | `muted` fill |
| Closed, archived | Outline only |
| Problem | `destructive` |

Avatars are the only multicolour element. `avatarTone(email)` picks zinc, orange, sky, teal or violet, so a person keeps the same colour everywhere.

## 3. Typography

- **Inter** for everything people read. Letter spacing -0.011em, or -0.02em on headings.
- **Geist Mono** for labels and machine values such as URLs.

| Role | Size | Weight | Classes |
|---|---|---|---|
| Page title | 28px | 500 | `text-[28px] font-medium tracking-tight` |
| Metric value | 28px | 500 | `text-[28px] font-medium tracking-tight` |
| Section heading (admin) | 18px | 500 | `text-lg font-medium` |
| Score in a table | 18px | 500 | `text-lg font-medium tracking-tight` |
| Body, nav, buttons, form labels | 14px | 400 or 500 | `text-sm` |
| Hints, emails, timestamps | 12px | 400 | `text-xs text-muted-foreground` |
| Label | 11px mono, uppercase, 0.12em | 500 | `label-mono` |

`label-mono` is the only label style. Use it for card titles, metric names, table headers and sidebar captions. Don't rebuild it from separate classes.

Use weights 400 and 500. The nav count is the one place that uses 600. Write labels in normal case in the code; the class makes them uppercase.

## 4. Spacing and layout

The base unit is 4px.

| Use | Value |
|---|---|
| Gap between cards | 16px (`gap-4`, `space-y-4`) |
| Card padding | 20px (`px-5`) |
| Gap between form fields | 16px (`gap-4`) |
| Label to field | 8px (`gap-2`) |
| Icon to text | 10px (`gap-2.5`) |
| Page sides | 16px on phones, 32px from 640px (`px-4 sm:px-8`) |
| Page bottom | 40px (`pb-10`) |

### Page shell

```
┌──────────────┬─────────────────────────────────────┐
│ ← Back       │ Page title          [theme] Log out │
│ Logo         │ Description                         │
│ WORKSPACE    │                                     │
│ Name         │ ┌─────────────────────────────────┐ │
│ ▓ Overview 3 │ │ Card                            │ │
│   Leads      │ └─────────────────────────────────┘ │
│   Criteria   │               16px                  │
│   …          │ ┌─────────────────────────────────┐ │
└──────────────┴─┴─────────────────────────────────┴─┘
     232px                    fluid
```

- The content column needs `min-w-0`. Without it, a wide table stretches the whole page on phones.
- Forms stop at 672px (`max-w-2xl`) and search fields at 384px (`max-w-sm`). Metrics and tables fill the width.

### Breakpoints

| Width | Change |
|---|---|
| Below 640px | Sidebar becomes a five-column icon bar on top. Metrics stack. Tables scroll inside their card. |
| 640px | Sidebar appears. Metrics use 2 columns. |
| 1024px | Metrics use 4 columns. |
| 1280px | List cards sit side by side. |

### New page template

```tsx
<>
  <DashboardTopbar title="Leads" description="One short sentence." />
  <main className="flex-1 space-y-4 px-4 pb-10 pt-4 sm:px-8">
    <Card className="max-w-2xl">…</Card>
  </main>
</>
```

## 5. Shape, borders and depth

| Element | Radius |
|---|---|
| Cards | `rounded-2xl` (24.5px) |
| Card inside a card | `rounded-xl` (19px) |
| Buttons, inputs, textareas, nav links, icon tiles | `rounded-lg` (13.6px) |
| Badges, avatars, count pills | `rounded-full` |

- Every card has a real 1px `border`. Don't use `ring` for an outline; rings are for focus.
- Light mode has no shadow. Dark mode adds a faint top highlight and a soft drop shadow through `shadow-card`.
- Never write a raw `box-shadow` for a surface. It replaces the focus ring instead of stacking with it.

## 6. Components

### Buttons

| Size | Height | Use for |
|---|---|---|
| `lg` | 40px | Forms, and anything beside an input |
| `default` | 32px | Page header actions |
| `sm` | 28px | Actions inside a table row or nested card |
| `icon` | 32px | Icon only; needs an `aria-label` |

| Variant | Use for |
|---|---|
| `default` | The main action, at most one per card |
| `outline` | Secondary actions such as Copy or Restore |
| `ghost` | Quiet actions such as Log out or the theme toggle |
| `destructive` | Suspend, delete |

Don't restate colours in `className`; the variant sets the fill and hover. Buttons move down 1px when pressed and fade to 50% when disabled. In forms, the button sits bottom left.

### Inputs

40px tall, 1px `input` border, transparent fill, 12px side padding. Text is 16px on phones, which stops iOS zooming in, and 14px from 768px.

```tsx
<div className="flex flex-col gap-2">
  <Label htmlFor="email">Gmail address</Label>
  <Input id="email" type="email" placeholder="you@gmail.com" />
  <p className="text-xs text-muted-foreground">Help text goes here.</p>
</div>
```

- Every field has a visible `Label`, or an `aria-label` for search and read-only fields. A placeholder is not a label.
- **Focus:** `ring` border and a 3px ring at 50%.
- **Error:** set `aria-invalid` for a red border and ring, with a `text-sm text-destructive` message above the button.
- **Textarea:** same look, at least 96px tall, not resizable. The criteria field uses 12 rows.
- **Search:** a 16px icon 12px from the left, with `pl-9` on the input.

### Cards

```tsx
<Card>
  <CardHeader><CardTitle>Criteria</CardTitle></CardHeader>
  <CardContent className="flex flex-col gap-4">…</CardContent>
</Card>
```

| Type | Structure |
|---|---|
| Form card | Label title, 20px padding, fields 16px apart |
| Metric strip | One card split by hairlines into 4 cells: label, value, hint, small graphic on the right |
| Mini stats | One card split into 3: 16px icon, value, grey word |
| List card | Label title and "View all →", then divided rows with 32px avatar, name, email and time |
| Quick links | 2×2 grid divided by hairlines, with a 36px `muted` icon tile, title and hint |

Group related numbers into one divided card instead of several floating cards.

### Navigation

- 16px icon, 14px text, 12px side padding, 8px top and bottom.
- **Active:** `bg-primary font-medium text-primary-foreground` and `aria-current="page"`.
- **Inactive:** `text-muted-foreground`, with a `muted` fill on hover.
- **Count pill:** `primary` fill, swapped to `primary-foreground` fill and `primary` text on the active link. Hide it at zero.
- The nav label and the page title must match.
- Each control appears once. The theme toggle lives in the page header only.

### Tables

- 44px header row with `label-mono`. Rows have 14px of vertical padding.
- Horizontal dividers only. No vertical lines and no zebra stripes.
- Hover and open rows use `bg-muted/50`.
- First and last cells get 20px of outer padding, to line up with card titles.
- Main value in `foreground`, supporting columns in `muted-foreground`, time right-aligned. Missing values show `—`.
- Clicking a lead opens a detail row beneath it. The chevron rotates 180°.

### Badges

20px tall, fully round, 8px side padding.

| Tier | Style | Status | Style |
|---|---|---|---|
| HOT | `primary` | NEW | `primary` |
| WARM | `accent` | REVIEWED | `muted`, main text |
| COLD | `muted` | CONTACTED | `muted`, grey text |
| | | ARCHIVED | Outline, grey text |

Tier colours are defined once, in `src/components/dashboard/tier-badge.tsx`. Use `TierBadge` for badges and `TIER_CHART` for charts.

### Icons

Lucide, outline style, in the current text colour.

| Place | Size |
|---|---|
| Nav, buttons, stat strips | 16px |
| Table rows, small buttons | 14px |

One icon means one thing across the product.

## 7. Charts

Charts are plain SVG using `currentColor`, so they follow the theme.

| Chart | Spec |
|---|---|
| Sparkline | 72×28px, 1.75px line, `muted-foreground`, no axes |
| Ring meter | 56px, about 4px stroke, `primary` on a 20% grey track, no arc at zero |
| Area | 2.25px `primary` line, fill fading from 28% to 0, up to 3 gridlines |
| Columns | `primary` for the first series, `foreground` at 40% for the second |
| Bars | 8px, fully round, `primary` on `muted` |
| Donut | HOT `primary`, WARM `primary` at 50%, COLD grey at 30%, always with a legend and numbers |

Give each large chart `role="img"` and an `aria-label`. Hide decorative ones with `aria-hidden`.

## 8. States

| State | What to show |
|---|---|
| Loading | "Loading leads…" in the card, and `—` in metrics |
| Empty | Real zeros, `—` for percentages, and one sentence with the next step |
| No search results | "No matching leads.", never "No leads yet." |
| Failed to load | "Could not load leads.", never the empty message |
| Saving | The button is disabled and reads "Saving…" |
| Saved | Small inline text near the button |
| Copied | Icon and label change for 1.5 seconds |

## 9. Motion

Motion only confirms an action: colour fades, the chevron rotation and the 1px button press, all at Tailwind's default 150ms. No entrance animations, bouncing or looping in the dashboard.

## 10. Writing

- Sentence case for titles, buttons and messages.
- Buttons say what happens: "Save criteria", "Connect Gmail", "Send email".
- Page descriptions are one short sentence.
- Recent times are relative: "21 minutes ago".
- Error messages say what failed, without blame or codes.

## 11. Do and don't

| Do | Don't |
|---|---|
| Use tokens such as `bg-primary` | Paste hex colours into components |
| Use `label-mono` | Combine your own mono, size and tracking classes |
| Use the component's `size` and `variant` | Override height, radius or fill per page |
| Keep one main button per card | Put two green buttons side by side |
| Put a word next to each colour | Rely on green or red alone |
| Show zero or a dash | Show sample data to a real user |

## 12. Checklist for a new screen

- [ ] Works at 390px wide with no sideways page scroll
- [ ] Checked in light and dark mode
- [ ] Loading, empty, no-results and error states exist
- [ ] Every input and icon button has a label
- [ ] Focus is visible when tabbing through
- [ ] New colour pairs meet 4.5:1
- [ ] Nav label matches the page title
- [ ] No hex colours, custom input heights or custom label styles

## 13. Copy-paste starter

For a new Tailwind 4 project. Load Inter and Geist Mono as `--font-inter` and `--font-geist-mono`, for example with `next/font`.

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

:root {
  --background: #ffffff;
  --foreground: #000000;
  --card: #ffffff;
  --card-foreground: #000000;
  --primary: #38835e;
  --primary-foreground: #ffffff;
  --muted: #f4f4f4;
  --muted-foreground: #6b6b6b;
  --accent: #e8f6ee;
  --accent-foreground: #2f7a56;
  --destructive: oklch(0.52 0.22 27.325);
  --border: #e8e8e8;
  --input: #e8e8e8;
  --ring: #38835e;
  --radius: 0.85rem;
  --card-shadow: 0 0 #0000;
}

.dark {
  --background: #171717;
  --foreground: #f5f5f5;
  --card: #222222;
  --card-foreground: #f5f5f5;
  --primary: #6ec89a;
  --primary-foreground: #08301c;
  --muted: #262626;
  --muted-foreground: #a3a3a3;
  --accent: rgba(110, 200, 154, 0.16);
  --accent-foreground: #c8edd9;
  --destructive: oklch(0.704 0.191 22.216);
  --border: rgba(255, 255, 255, 0.1);
  --input: rgba(255, 255, 255, 0.12);
  --ring: #6ec89a;
  --card-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 8px 28px rgba(0, 0, 0, 0.22);
}

@theme inline {
  --font-sans: var(--font-inter);
  --font-mono: var(--font-geist-mono);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --shadow-card: var(--card-shadow);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
}

@utility label-mono {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  line-height: 1rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html {
    @apply font-sans;
  }
  body {
    @apply bg-background text-foreground antialiased;
    letter-spacing: -0.011em;
  }
  h1, h2, h3 {
    letter-spacing: -0.02em;
  }
}
```

Class recipes for the main parts:

```
Card          rounded-2xl border border-border bg-card shadow-card p-5
Main button   h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground
Input         h-10 w-full rounded-lg border border-input bg-transparent px-3 text-base md:text-sm
              focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none
Badge         inline-flex h-5 items-center rounded-full px-2 text-xs font-medium
Active nav    flex items-center gap-2.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground
Metric value  text-[28px] font-medium tracking-tight
```
