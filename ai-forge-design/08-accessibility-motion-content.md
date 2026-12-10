# AI Forge — 08: Accessibility, Motion & Content

> The rules that keep the system usable by everyone and honest in every word. WCAG 2.1 AA is the
> floor; several patterns target AAA. Motion is a grammar, not decoration. Microcopy is a product
> surface, not an afterthought.

---

## 1. Accessibility (WCAG 2.1 AA baseline)
### 1.1 Color & contrast
- Text ≥ **4.5:1** (normal) / **3:1** (≥24px or 18.66px bold); non-text UI ≥ **3:1**.
- **Never color alone** — every status/state pairs color with icon **and** text/label.
- Verify both themes against `03` §Contrast gates before merge (automated axe + manual spot-check).

### 1.2 Keyboard & focus
- Every interactive element reachable/operable by keyboard; tab order = visual order.
- Visible focus ring always (`--shadow-focus`, 2px orange + 2px offset); never `outline:none` without replacement.
- Shortcuts: `n` next · `r` review · `⌘/Ctrl+K` search · `?` shortcut sheet · `Esc` close overlays.
- Focus management: modals/sheets trap focus and restore to trigger; route changes move focus to the H1.

### 1.3 Screen readers & semantics
- One `<h1>` per screen; logical heading hierarchy; landmark regions (`nav/main/aside`).
- `aria-live="polite"` for verify results, XP changes, toasts; `assertive` only for errors that block.
- The Forge Map is exposed as an **ordered list of links** (not a canvas); nodes have descriptive labels ("T4 Agentic, Level 3, ready").
- Form fields: explicit `<label>`, `aria-describedby` for helper/error; `aria-invalid` on error.
- Icons decorative → `aria-hidden`; meaningful icons → `aria-label`.

### 1.4 Touch, motion & timing
- Targets ≥ **44×44** (`--tap-min`); spacing between targets ≥8px.
- No interaction depends on hover; no time limits that can't be extended/disabled (checkpoint timer **off by default**).
- Respect `prefers-reduced-motion` (see §2) and OS font scaling.

### 1.5 Zoom, text & reflow
- Layout usable at **200% zoom** / large font scale (test at 320px width); no horizontal scroll for content; text truncation only where expandable.
- Body text never below 16px; fluid type only for display.

### 1.6 Content & cognition
- Plain language (grade ~9); define jargon on first use (glossary link).
- Consistent navigation & naming; error messages say **what happened + how to fix**.
- No flashing >3Hz; no autoplaying media; sound/haptics off by default.

### 1.7 Testing gates
| Gate | Tool/Method | Pass |
|---|---|---|
| Automated | `npm run audit:a11y` (static screen scan: img alt, button/input names, iframe title) in `verify` + CI, every screen | 0 critical findings (axe-core deep pass stays a beta step) |
| Keyboard | Manual pass all flows | 100% operable |
| Screen reader | TalkBack (Android) + VoiceOver (iOS) spot pass | core flows announce correctly |
| Contrast | Token audit script | all pairs meet targets |
| Reduced motion | Emulated pass | no animation beyond 1ms |

## 2. Motion grammar
### 2.1 Principles
Motion **explains a state change** and is **skippable**. It never loops for decoration, never blocks input, never exceeds budget.

### 2.2 Tokens (from `03` §7)
| Intent | Duration | Easing |
|---|---|---|
| Micro (hover, toggle, tick) | 120ms | `--ease-standard` |
| Standard (enter, expand, tab) | 200ms | `--ease-standard` |
| Emphasis (sheet, card lift) | 320ms | `--ease-standard` |
| Ceremony (level, gate, badge) | 480–900ms | `--ease-spring` (celebrate only) |
| Exit | any | `--ease-exit` |

### 2.3 Choreography rules
- Enter from `opacity 0 + translateY(4–8px)`; exit to `opacity 0` (no big slides).
- Stagger lists by 30–50ms, max 6 items.
- **The Strike:** 120ms spark flash + 1px grid pulse — the signature "something was forged" cue.
- Ceremonies ≤900ms, always with a **Skip** affordance and a static end-state.

### 2.4 Reduced motion
- `prefers-reduced-motion: reduce` → all durations → 1ms; ceremonies become 200ms opacity fades; no parallax, no pulses, no Lottie autoplay.
- A separate in-app **"Reduce motion"** setting overrides OS if users want it.

## 3. Content & microcopy system
### 3.1 Voice (from `01`) applied to UI
- Practitioner-to-practitioner; direct, specific, unhyped.
- Second person, present tense, active verbs ("Build the eval", not "The eval will be built").
- Sentence case for body; UPPERCASE mono only for **labels/tags**, never for sentences.

### 3.2 Microcopy patterns
| Context | Pattern | Example |
|---|---|---|
| Button | Verb + object | "Verify output", "Start lesson" |
| Success | Name the artifact | "Tool loop shipped. +40 XP." |
| Error | What + fix, no blame | "We couldn't read that output. Paste the last 3 lines and try again." |
| Wrong answer | Reframe + teach | "Not quite — the tool loop needs a stop condition. Here's why." |
| Empty | Invite one action | "No artifacts yet. Finish Lesson 1 to forge your first." |
| Destructive | State consequence | "Reset progress? This erases XP, badges, and field notes. Can't be undone." |
| AI-assist | Tag + caution | "AI-assisted suggestion — verify before you ship." |
| Currentness | Date-stamp | "Verified against Gemini 3.x · 2026-09-21." |
| Streak break | Mercy | "Streaks bend. Start today's rep." |
| Gate pass | Earned, brief | "Checkpoint passed — 82%. Gate open." |

### 3.3 Terminology (UI glossary — single source)
`Track · Level · Module · Lesson · Practice · Lab · Checkpoint · Gate · Project · Boss · Capstone · Artifact · Portfolio · XP · Streak · Shield · Badge · Quest · Field note · Review ghost · The Floor · Forge Map · AI-assist`.

### 3.4 Localization readiness
- No text baked into images/SVG (except logo); all strings externalized; allow ~35% expansion; no concatenated fragments; avoid idioms.

## 4. Notifications & interruption ethics
- Local notifications only (offline); **opt-in per category** (streak reminder, review due, cohort).
- Quiet hours default on; max 1 nudge/day; no guilt language; easy global off.
- Never use notifications to sell.

## 5. Inclusive content rules
- Examples use diverse, neutral names/scenarios; no regional-only references in core content.
- No ableist/competitive-shaming language ("crush the competition", "no excuses").
- Failure framing is always constructive and specific.

## 6. Review & enforcement
- **Definition of done (design):** axe 0 critical · keyboard pass · reduced-motion pass · contrast pass · microcopy review against §3 · both themes · 200% zoom.
- Lint: forbid raw hex outside tokens; forbid emoji as icons; enforce focus-visible; enforce aria labels on icon-only controls.
