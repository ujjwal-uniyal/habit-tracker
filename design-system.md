# Habit Tracker — Design System

> Generated following the UI UX Pro Max `design-system` skill methodology (three-layer tokens).
>
> **Brief:** Calm/focused mood · card-based layout · fire-orange streak accent · strong completion affordance · light theme.

## 1. Mood & Principles

| Principle | Expression |
|---|---|
| Calm | Cool off-white canvas, low-saturation focus blue, generous whitespace, soft card shadows |
| Focused | Single primary accent per surface; muted secondary chrome; no gradients |
| Rewarding | Fire-orange streak chip that warms the eye; assertive green on completion |
| Honest affordance | Completed cards gain a clear left-border accent + soft green tint so state is legible at a glance |

## 2. Three-Layer Token Architecture

```
primitive  →  semantic  →  component
 (raw hex)   (purpose)     (per-element)
```

### 2.1 Primitive tokens (palette)

| Token | Hex | Notes |
|---|---|---|
| `gray-50` | `#f8fafc` | Page canvas |
| `gray-100` | `#f1f5f9` | Subtle bg |
| `gray-200` | `#e2e8f0` | Borders / dividers |
| `gray-400` | `#94a3b8` | Placeholder |
| `gray-500` | `#64748b` | Muted text |
| `gray-700` | `#334155` | Secondary text |
| `gray-900` | `#0f172a` | Ink (primary text) |
| `focus-500` | `#5b7fff` | Focus accent (lighter) |
| `focus-600` | `#3b5bdb` | Focus accent (primary) — calm indigo-blue |
| `focus-700` | `#2f47b3` | Focus accent (pressed) |
| `success-50` | `#ecfdf5` | Soft success tint |
| `success-500` | `#10b981` | Success surface |
| `success-600` | `#059669` | Success accent |
| `success-700` | `#047857` | Success pressed |
| `flame-50` | `#fff7ed` | Soft streak tint |
| `flame-500` | `#f97316` | Streak flame |
| `flame-600` | `#ea580c` | Streak flame (strong) |
| `flame-700` | `#c2410c` | Streak flame (text-on-tint) |
| `danger-500` | `#ef4444` | Delete hover |
| `danger-600` | `#dc2626` | Delete primary |

### 2.2 Semantic tokens

| Token | Primitive | Purpose |
|---|---|---|
| `--bg-canvas` | `gray-50` | App background |
| `--bg-surface` | `#ffffff` | Cards / inputs |
| `--bg-surface-muted` | `gray-100` | Filter group, stats header |
| `--fg-default` | `gray-900` | Ink |
| `--fg-muted` | `gray-500` | Muted labels, placeholder |
| `--fg-secondary` | `gray-700` | Supporting text |
| `--border-default` | `gray-200` | Card + input borders |
| `--ring-focus` | `focus-500` | Keyboard focus ring |
| `--primary` | `focus-600` | Primary action (Add) |
| `--primary-hover` | `focus-700` | Primary pressed |
| `--primary-soft` | `#eef2ff` | Primary tint |
| `--success` | `success-600` | Completion action |
| `--success-soft` | `success-50` | Completed-card tint |
| `--danger` | `danger-600` | Delete |
| `--flame` | `flame-600` | Streak |
| `--flame-soft` | `flame-50` | Streak tint |

### 2.3 Component tokens

| Token | Value |
|---|---|
| `--card-bg` | `var(--bg-surface)` |
| `--card-radius` | `16px` |
| `--card-shadow` | `0 1px 2px rgba(15,23,42,.04), 0 6px 20px rgba(15,23,42,.06)` |
| `--card-border` | `1px solid var(--border-default)` |
| `--card-completed-accent` | `3px solid var(--success)` left border |
| `--card-completed-bg` | `var(--success-soft)` |
| `--btn-primary-bg` / `--btn-primary-fg` | `var(--primary)` / `#fff` |
| `--btn-success-bg` | `var(--success)` |
| `--btn-danger-bg` | `var(--danger)` |
| `--chip-streak-bg` / `--chip-streak-fg` | `var(--flame-soft)` / `var(--flame)` |
| `--chip-completed-bg` / `--chip-completed-fg` | `var(--success-soft)` / `var(--success)` |

## 3. Typography

| Role | Font | Scale |
|---|---|---|
| Display (h1/h2) | `Plus Jakarta Sans` 700 | `1.875rem → 2.25rem` |
| Body | `Inter` 400/500/600 | `0.875rem → 1rem` |
| Numeric (streak numbers) | `Inter` 700 tabular-nums | `1.5rem` |

## 4. Spacing & Radius

- Spacing scale: Tailwind defaults (0.25rem step).
- Card radius: `16px` · Button radius: `10px` · Input radius: `10px` · Chip radius: `999px`.

## 5. States (component spec)

| Component | Default | Hover | Pressed | Completed |
|---|---|---|---|---|
| Habit card | surface bg, border | — | — | **success-soft bg + success left border** |
| Primary button | `primary` | `primary-hover` | `brightness(.95)` | — |
| Success button | `success` | `brightness(1.1)` | `brightness(.95)` | — |
| Danger button | `danger` | `brightness(1.1)` | — | — |
| Streak chip | `flame-soft` bg / `flame` fg | — | — | — |

## 6. UX checklist applied in this app

- [x] Keyboard-submit on Add form, input auto-clears on success
- [x] Inline validation errors with shake affordance + `role="alert"`
- [x] Empty states distinguishable from "no matches"
- [x] AnimatePresence enter/exit for list items, preserving context
- [x] Page transitions use route-level fade, not jarring slide
- [x] Completion state is color + icon + strike-through (triple-redundant affordance, color-blind safe)
- [x] Streak chip uses warm color + 🔥 glyph (icon + text)
- [x] Focus ring on all interactive elements via `--ring-focus`
