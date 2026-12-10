# AI Forge — 06: Component Library

> The implementable UI kit. Every component is specified with anatomy, states, tokens, a11y, and
> usage. Built with Tailwind v4 + token variables (`03`). No raw hex; no remote assets.

Legend states: `default · hover · focus · active · disabled · loading · error · success`.
All interactive targets ≥ `--tap-min` (44px). All focus visible via `--shadow-focus`.

---

## 1. Primitives

### 1.1 Button
- **Variants:** `primary` (ink bg), `brand` (orange — one per view), `secondary` (hairline outline), `ghost` (text), `danger` (error, confirm-gated).
- **Sizes:** `sm` 32h · `md` 44h · `lg` 52h. Radius `--radius-none`.
- **Anatomy:** optional leading icon (24px) · label (Inter 600) · optional trailing icon.
- **States:** hover darkens bg; focus = 2px orange ring + 2px offset; active = 1px translate; disabled = `--action-disabled-*`; loading = inline spark spinner + label swap, width locked.
- **A11y:** real `<button>`; `aria-busy` while loading; `aria-disabled` when disabled.

### 1.2 Icon button
- 44×44 min; 1.5px stroke icon; `aria-label` required; ghost default; hairline on hover.

### 1.3 Input / Textarea / Select
- `--input-bg/border`; radius none; focus = orange border + ring; label = `label-mono` above; helper text `text-secondary`; error = `--status-error` border + message + icon.
- Password/key fields: reveal toggle; **never** log or echo values (BYOK key).
- Select: native on mobile (platform picker), custom on desktop.

### 1.4 Chip / Tag / Badge
- `Chip` (filter/select, pill 2px radius), `Tag` (static, mono uppercase), `Badge` (status dot + label).
- Status badge pairs **color + icon + text** (never color alone).

### 1.5 Progress
- `ProgressBar` (XP, mastery): track `--xp-track`, fill `--xp-fill`/`--mastery`; height 6/8/12; mono numeric label right-aligned, tabular.
- `ProgressRing` (per-track mastery): SVG, center numeric; animates on change (base dur).
- `Stepper` (onboarding, labs): mono step indices, done = check, current = orange.

### 1.6 Divider / Hairline / GridUnderlay
- `Hairline` 1px `--border`; `SectionLabel` (mono uppercase + hairline rule); `GridUnderlay` = faint `--grid-module` pattern behind heroes/map.

## 2. Surfaces

### 2.1 Card
- `--card-bg/border`, radius none, padding `space-4/6`. Variants: `plain`, `interactive` (hover border-strong + 1px lift), `elevated` (shadow-sm), `accent` (left 2px orange rule).
- Anatomy: optional `label-mono` eyebrow · title (h3) · body · footer actions.

### 2.2 Panel / Sheet / Modal / Dialog
- `Sheet` (bottom, mobile) and `Dialog` (centered, radius lg) for confirmations only.
- Backdrop = `rgba(0,0,0,.4)` + optional grid; focus trap; `Esc` closes; return focus to trigger.
- **Boss overlay** = full-screen, `--z-boss`, skippable ceremony.

### 2.3 Toast / Inline notice
- Toast: bottom (above tabs), mono label + message + optional action; auto-dismiss 4s (pause on hover); `aria-live="polite"`.
- Inline notice: `info/success/warning/error` using `-soft` backgrounds + status border-left.

### 2.4 Skeleton / Empty / Error
- `Skeleton`: hairline shimmer (reduced-motion = static).
- `EmptyState`: illustration + title + one action.
- `ErrorState`: plain language + retry + "what happened" details (collapsible, mono).

## 3. Navigation

### 3.1 Bottom tab bar / Left rail
- 5 items (see `05` §2); active = filled icon + orange indicator; labels always visible (mono 10px).
- Rail (≥lg): 72px, icon+label stacked; supports keyboard.

### 3.2 App bar
- Back (contextual) · title (`label-mono` or h3) · one action. Sticky, hairline bottom, safe-top.

### 3.3 Breadcrumb / Path trail
- Mono trail `T4 · M3 · Lesson 2` for deep screens; tappable segments.

### 3.4 Tabs / Segmented control
- Max 4 segments; 2px orange underline for active; keyboard arrow support.

## 4. Learning components

### 4.1 ContentBlock
- Types: `prose`, `callout`, `code`, `diagram`, `field-note`, `checkpoint-inline`, `ai-assist`.
- `prose`: max 68ch, `body`, generous rhythm.
- `callout`: variants `note/tip/warning/currentness` (with "verified against" date).
- `code`: mono, copy button, line numbers, no syntax-only color (a11y) — use weight/underline accents + optional subtle token hues that pass contrast.

### 4.2 InlineCheck / QuestionCard
- Types: single, multi, ordering, fill-code, short-answer.
- States: unanswered · selected · correct (success + explanation) · incorrect (merciful: "here's why", show correct, no red wall) · skipped.
- Always shows an **explanation** and optional "add to field notes".

### 4.3 TerminalLab
- Anatomy: task brief (left/top) · `paste zone` (accepts pasted output) · `Run/Verify` · results panel.
- Verifier result: golden-question list with pass/fail per item (mono, tabular), score `3/5`, and "why" per item.
- `CommandBlock`: copy-to-clipboard command with mono + copy affordance; no auto-execution.
- Offline: verification is local/rule-based by default; AI-assist only if BYOK.

### 4.4 ArtifactCard / PortfolioItem
- Title · date · `verified` seal · score · open/export. Grid on tablet+, list on phone.

### 4.5 FieldNote
- Capture: quick-add (text + optional code), tag, auto-link to current module; searchable; exportable.

## 5. Gamification components (visuals detailed in `07`)
- `MapNode` (locked/ready/active/done) · `GateNode` · `BranchFork` · `XPMeter` · `StreakFlame` (+ save shield) · `BadgeCard` · `QuestCard` · `ReviewGhost` · `BossFrame` · `FloorRow` (leaderboard, opt-in).

## 6. Data & feedback
- `StatTile` (label-mono + big numeric + delta) · `Sparkline` · `MasteryRadial` · `HeatStrip` (streak calendar).
- Chart theme via tokens; tooltips keyboard-focusable; no color-only encoding.

## 7. Feedback & state components
- `SparkStrike` (micro celebration on forge) · `LevelUpCeremony` (skippable) · `StreakIgnition` · `BadgeUnlock` · `LoadingPulse` (forge grid).

## 8. AI-assist components (honest AI)
- `AIAssistPanel`: header `AI-ASSIST` tag + model/date + "verify" note; suggestions are **never** auto-applied; explicit insert/copy.
- `AIStatusPill`: `off · ready · thinking · offline · error` (non-blocking, inline).
- Tokens: `--ai-*`. Contrast-gated; visually distinct from core content so users never confuse AI output with curriculum truth.

## 9. Component governance
- **One implementation per pattern**; no variant forks outside this doc without review.
- Each component: story + a11y coverage (`audit:a11y` gate; TEST-003 SSR contract tests for
  primitives; axe deep-pass is a beta step) + light/dark snapshot + reduced-motion snapshot.
- Naming: `PascalCase` components, `kebab` files; props typed; no inline hex; tokens only.
- Coverage gate: any new screen must compose from this library; new primitives require a token + spec addition here first.
