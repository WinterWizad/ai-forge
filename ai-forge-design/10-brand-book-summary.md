# AI Forge — 10: Brand Book (living summary)

> The one-page guide a teammate can read before shipping anything. Keep current; this is the
> fastest reference in the set. Full detail lives in `01`–`09`.

---

## 1. Who we are
**AI Forge** (progression system: **Levels**; app world: **the Forge**). A mastery-gated,
artifact-producing academy that turns self-taught developers into AI engineers who ship.
Positioning: *the forge where AI engineers are made.*

**Tagline:** **Forge the engineer who ships.**
**Short:** Build. Gate. Ship. · **Mastery promise:** Progress you can show.

## 2. The idea
> **Precision at rest, spark on action.**
A workshop (make real things) meets a terminal (real tools): sharp geometry, a schematic grid,
and exactly **one** high-voltage accent for the moment something works.

## 3. Non-negotiables (design laws)
1. **Artifacts, not attendance** — progress = what you made.
2. **Signal over decoration** — if it doesn't inform or act, cut it.
3. **One voltage** — a single orange (`#ff5229`) accent per view.
4. **Sharp precision** — zero-radius primary surfaces, hairline rules.
5. **Mercy by design** — failure is data; retries are kind and varied.
6. **Honest AI** — AI output is always tagged `AI-ASSIST` and never masquerades as truth.
7. **Motion = meaning** — animation explains state; skippable; reduced-motion respected.
8. **Offline by default** — nothing essential needs the network.

## 4. Identity at a glance
| Element | Rule |
|---|---|
| Symbol | Geometric anvil + single orange spark (24×24 grid) |
| Wordmark | `AI FORGE` · Inter 700 · caps · tight tracking · spark dot |
| Monogram | `AF` in a square with one clipped "spark notch" |
| Clear space | ≥ anvil-base height on all sides; symbol min 16px |
| Misuse | no rotate/stretch/outline/gradient/shadow |

## 5. Color
| Role | Light | Dark |
|---|---|---|
| Canvas / surface-0 | `#fbfbf8` | `#0e0e0d` |
| Paper / surface-1 | `#ffffff` | `#171716` |
| Ink / text-primary | `#000000` | `#f5f5f2` |
| Brand (spark) | `#ff5229` | `#ff6b47` |
| Hairline | `#e5e5e5` | `#2e2e2c` |
| Success / Warning / Error / Info | `#16a34a` / `#d97706` / `#dc2626` / `#2563eb` | lifted variants |
Dark is **not** an invert: surfaces lighten with elevation. Status is **never** color-alone (icon+label too).

## 6. Type
- **Inter** — display + body (screen-tuned, neutral).
- **JetBrains Mono** — code, labels, data, tags (engineers' texture).
- Labels are UPPERCASE mono; code is normal-case mono; numbers are tabular.
- Body ≥16px; max ~68ch; no centered body text.

## 7. Shape & space
Radius `0` for primary surfaces (2px tags, 8px modals only) · 1px hairlines · faint 20px grid motif ·
near-flat depth · 44px minimum touch targets.

## 8. Voice
**Practitioner-to-practitioner. Direct, specific, unhyped.**
Say: "You shipped a working tool loop." · "75% is the mastery line — retry is free and questions change." · "Verified against Gemini 3.x · 2026-09-21."
Never: "Unleash the power of AI!", "Awesome job!! 🎉", "10x your journey."
**Lexicon:** build · ship · tool loop · eval · SLO · permission · artifact · mastery · forge · terminal.
**Ban:** revolutionary · unleash · supercharge · guru · journey · magic.

## 9. Motion
Easing `cubic-bezier(0.2,0,0,1)`; 120 / 200 / 320 / 480ms.
Signature **Strike** = 120ms spark + grid pulse on any forge.
Ceremonies ≤900ms, skippable, ≤7 total. Reduced-motion → 200ms fades.

## 10. Gamification in one breath
Map with node states (locked/ready/active/done/gate/boss) · XP mapped to real work · streaks with
**mercy saves** · evidence-linked badges (bronze→steel→gold→forge) · optional quests · opt-in
leaderboard (**the Floor**, by mastery not time) · **review ghosts** for spaced repetition.

## 11. Two voices, one bar
**Achiever** (orange-forward, ranks/gates) and **Explorer** (calm, quests/discovery) share the same
curriculum and rigor; the UI re-weights emphasis, never forks learning.

## 12. Accessibility (floor)
WCAG 2.1 AA · 4.5:1 text / 3:1 UI · full keyboard + visible focus · screen-reader landmarks +
live regions · 200% zoom · reduced-motion honored · plain language · no color-only meaning.

## 13. Quick do / don't
| Do | Don't |
|---|---|
| One orange accent; hairline structure | Gradient rainbow; heavy borders/shadows |
| Technical line illustration | Cartoon mascots, stock robots, 3D gel |
| Honest, specific microcopy | Hype, guilt, emoji spam |
| Motion that explains state | Looping decoration |
| Offline-safe, bundled assets | Remote fonts/CDN/emoji icons |

## 14. Asset & budget cheat-sheet
Lottie ≤1MB total · fonts ≤~120KB · icons ≤3KB each · JS ≤260KB · tokens are the source of truth ·
no raw hex in components · no emoji as icons.

## 15. Open decisions
1. Masterbrand: **AI Forge** (recommended) vs **AiLevel** (kept as the "Levels" system name).
2. Final approval of the anvil+spark symbol (vs monogram-led identity).
3. Confirm Android-first asset priority; iOS export at P1.
