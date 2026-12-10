# AI Forge — 02: Visual Identity

> The designed system: logo, color, typography, shape, motif, motion, sound. Derived from the
> editorial-engineering (Mistral-influenced) foundation, but specific to AI Forge.

---

## 1. Identity idea: "The Forge Grid"
AI Forge sits at the intersection of **a workshop** (make real things) and **a terminal** (real
tools). The visual system expresses that with:
- **Sharp, machined geometry** (zero-radius, hairline rules, precise alignment).
- **A grid underlay** (engineering paper / schematic) used as an ambient motif, not decoration.
- **One high-voltage spark** (the orange accent = heat in the forge = the moment something works).

> Motto in pixels: *precision at rest, spark on action.*

## 2. Logo system

### 2.1 Construction
- **Symbol (primary mark):** a geometric **anvil** (solid black) with a single **spark** (orange) rising from the strike point. Built on a 24×24 unit grid with 1-unit hairlines. (This matches the generated app icon direction.)
- **Wordmark:** **AI FORGE** set in Inter, `font-weight 700`, tight tracking (`-0.02em`), all caps, with a single hairline rule beneath and a small orange spark dot after "FORGE".
- **Monogram:** an **"AF" ligature** inside a square with one clipped corner (the "spark notch"), for favicons/avatars.

### 2.2 Lockups & files
| Variant | Use |
|---|---|
| `logo-primary-h` | Symbol + wordmark, horizontal (default) |
| `logo-stacked` | Symbol over wordmark (square-ish spaces, splash) |
| `logo-symbol` | Symbol only (app icon, favicon, loading) |
| `logo-wordmark` | Text only (small UI, co-brand) |
| `logo-mono-black` / `logo-mono-white` | One-color print/knockout |
| `logo-mono-orange` | Accent-only contexts (rare) |

### 2.3 Rules
- **Clear space:** ≥ the height of the anvil base (X) on all sides.
- **Minimum sizes:** symbol 16px; horizontal lockup 96px wide; never below legibility floor.
- **Misuse:** no rotation, no stretch, no outlines, no drop shadows, no gradient fills, no placing on busy imagery without a hairline "docking bay" panel.
- **Knockout:** on dark, use white wordmark + orange spark (never black).

## 3. Color system

### 3.1 Primitive palette (from the editorial-engineering foundation)
| Role | Hex | Notes |
|---|---|---|
| Canvas (warm off-white) | `#fbfbf8` | Light background |
| Paper | `#ffffff` | Cards on canvas |
| Ink | `#000000` | Primary text/CTA |
| Brand (spark orange) | `#ff5229` | **Single accent** — brand, action, mastery |
| Hairline | `#e5e5e5` | Rules, borders, grid |
| Muted | `#666666` | Secondary text |
| Grays 50–900 | see `03` | Structure/elevation |

### 3.2 Accent discipline ("single voltage")
Orange appears **once per view** as the dominant accent (primary CTA *or* the active/mastery element).
Everything else is ink, canvas, hairline, and gray. Skill/status colors exist but are subdued and
always paired with an icon or label.

### 3.3 Semantic + track colors
| Token | Light | Dark | Use |
|---|---|---|---|
| `success` | `#16a34a` | `#4ade80` | Pass, verified, active |
| `warning` | `#d97706` | `#fbbf24` | Expiring, needs attention |
| `error` | `#dc2626` | `#f87171` | Fail, destructive (used sparingly, never a wall) |
| `info` | `#2563eb` | `#60a5fa` | Neutral info |
| `mastery` | `#ff5229` | `#ff6b47` | Progress fill, checkpoint gates |

**Track identity** is **glyph-first**, hue-second (never color-alone): T1 Foundations, T2 Prompt, T3
LLM Apps, T4 Agentic (flagship = orange-forward), T5 ML, T6 DL, T7 FDE — each with a distinct
geometric icon and a restrained hue used only on its map node/label chip.

### 3.4 Dark mode philosophy
Not an invert. **Surfaces get lighter as elevation/interaction increases** (0/1/2/3 surface scale),
hairlines lighten, and orange is slightly lifted (`#ff6b47`) to hold contrast. See `03` §Dark.

## 4. Typography

| Family | Role | Rationale | Bundling |
|---|---|---|---|
| **Inter** (variable) | Display + body | Neutral, screen-tuned, excellent at small sizes | Bundle subset (latin), self-hosted |
| **JetBrains Mono** (variable) | Code, labels, data, tags | Engineers' native texture; aligns with terminal tasks | Bundle subset, self-hosted |

**Type roles**
| Token | Family | Size/Weight | Use |
|---|---|---|---|
| `display-1` | Inter | 48/700 tight | Onboarding hero, boss titles |
| `display-2` | Inter | 36/700 | Section heroes |
| `h1`–`h3` | Inter | 30/24/20 · 600 | Screens |
| `body` | Inter | 16/400 relaxed | Reading |
| `body-sm` | Inter | 14/400 | Secondary |
| `label-mono` | JetBrains Mono | 10–12/500, 0.1em, UPPERCASE | Section labels, tags, badges, status |
| `code` | JetBrains Mono | 14/400 | Lessons/labs/verifier output |
| `numeric` | JetBrains Mono | tabular | XP, timers, scores |

**Typesetting rules:** max line length ~68ch; headings tight tracking, body normal; never center body
text; mono is always uppercase for *labels* but normal case for *code*; numeric values always tabular
so counters don't jitter.

## 5. Shape, line & space
- **Radius:** `0` for primary surfaces/buttons/inputs/cards; `2px` for tags; `8px` only for modals/avatars. (Sharp geometry = precision.)
- **Lines:** 1px hairlines everywhere; 2px for focus/active; **grid lines** as a background pattern (`20px` module) at low contrast.
- **Spacing:** 4px base scale; generous vertical rhythm; density with breathing room (mobile-first).
- **Depth:** near-flat. Elevation implied by hairline + surface tone + (rare) tiny shadow; **no glossy 3D**.

## 6. Graphic motif & imagery
- **"The Grid":** a faint schematic grid/sparkline motif; used in empty states, headers, and the map world.
- **"The Trace":** a single continuous line that becomes a circuit/path — used to visualize the skill tree and agent "tool loop" (line → node → line).
- **Illustration style:** **isometric/technical line art**, monochrome ink + one orange highlight, drawn like a schematic (not cartoon, not 3D render). Explains a *mechanism*, never decorative.
- **Photography:** none in-product (offline + no licensing risk). If ever used in marketing, prefer high-contrast editorial workspace shots, desaturated, one orange object.

## 7. Iconography
- **Product icons:** 24×24 grid, 1.5px stroke, outline-first, geometric, rounded joins minimal; filled variant only for selected/active nav.
- **Gamification icon set:** forge-themed but precise — anvil, spark, hammer, gear, key, gate, boss, flame, shield (streak-save), map node.
- **Track icons:** unique geometric glyphs (not emoji), color-agnostic (must read in mono).
- Icon color inherits text; never multi-color except the single orange accent.

## 8. Motion identity (motion-first, 2026)
Motion is a **brand asset**, governed by a grammar (full spec in `08`):
- **Precision easing:** `cubic-bezier(0.2, 0, 0, 1)` for entrances; `cubic-bezier(0.4, 0, 1, 1)` for exits.
- **Durations:** 120ms (micro), 200ms (standard), 320ms (emphasis), 480ms (ceremony/boss).
- **Signature move — "The Strike":** a 120ms spark flash + 1px grid pulse when something is *forged* (lesson done, lab verified, gate passed).
- **Level-up:** anvil strike → spark burst → level number "clangs" (scale punch 0.96→1.04→1). ≤900ms, skippable.
- **Reduced motion:** all ceremonies degrade to a 200ms opacity change; no loops.

## 9. Sound & haptics (optional, additive — off by default)
- **Sonic logo (brand sting):** a short metallic "ting" (forge strike), ≤600ms, for app open/level-up only.
- **UI sounds:** soft tick on submit, low "thunk" on checkpoint fail (merciful), rising chime on pass.
- **Haptics (mobile):** light impact on correct/verify, medium on level-up, rigid on boss pass.
- **Rule:** all sound/haptics **off by default**, one Settings toggle, never required to understand state.

## 10. Applications (templates to define in `09`)
App icon (adaptive Android + iOS), splash, favicon, social/OG templates, badge chips, certificate
"forged" seal, store feature graphics, brand book. Each is an *instance* of the system above.

## 11. Do / Don't summary
| Do | Don't |
|---|---|
| One orange accent per view | Rainbow of gradient accents |
| Hairline structure, generous space | Heavy borders, drop shadows, rounded blobs |
| Mono for labels/data | Mono for paragraphs |
| Technical line illustration | Cartoon mascots, stock robots, 3D gel |
| Motion that explains state | Looping decorative animation |
