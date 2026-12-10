# AI Forge — 00: Design Brief

> The contract for the design phase: why we're designing, for whom, against what, and how we'll know
> it worked. Everything in `01`–`10` traces back here.

---

## 1. Context
AI Forge / AiLevel is a **gamified, multi-track AI-engineering academy** that takes a self-taught
early-career developer and makes them able to design, build, deploy, and govern AI systems and
agents. The product promise is *artifacts over attendance*: the unit of progress is a shippable
object, and gamification serves **mastery**, not vanity metrics.

Design therefore has to do three jobs at once:
1. **Teach without clutter** (micro-learning, progressive disclosure, low cognitive load).
2. **Motivate without manipulating** (meaningful progression, streaks with mercy, approval of real work).
3. **Signal credibility** (a brand that looks like it was made by serious engineers, not a toy).

## 2. Objectives
| Level | Objective |
|---|---|
| Business | Make AI Forge feel like a **professional instrument**, supporting paid tracks + cohort licensing and the "AI Forge graduate" employer signal. |
| Product | Reduce early-churn ("understand dip") via onboarding + a first win in session one. |
| Design | A **coherent, implementable system**: tokens + components that ship in light *and* dark, fully offline, WCAG AA. |
| Brand | A distinctive, non-generic AI identity that survives framework churn (mechanism-first, not trend-first). |

## 3. Audience
### Primary persona — "The Builder" (self-taught early-career dev, slightly below intern)
- Codes a bit, no AI/agent mental model, no production experience. Motivated by **getting hired**.
- Lives in a terminal and an editor; distrusts hype; responds to **specific, current, real** language.
- Wants proof of competence (portfolio), not lectures.

### Motivation split (from product Report 05 §3)
- **Achievers (~45%):** ranks, badges, boss battles, quantified artifacts, leaderboards (opt-in).
- **Explorers (~41%):** sandbox, field-note banks, quest board, free-roam after gates.
> Design must serve **both** with the same curriculum: two visual "voices" (progress vs. discovery),
> one mastery bar.

### Secondary
CS grads who skipped applied AI; career-switchers; (later) B2B cohorts/reskilling.

### Not for
Absolute beginners; researchers. The UI assumes baseline coding literacy.

## 4. Competitive set (what we borrow / reject)
| Reference | Borrow | Reject |
|---|---|---|
| **Duolingo** | Streak habit loop, path clarity, micro-wins | Owl-guilt, hearts-punishment, cartoonish mascot tone |
| **Brilliant** | "Learn by doing", clean interactive lessons | Verbose exposition |
| **Mimo / TryHackMe** | Micro-achievements, terminal tasks, tracks | Flat dark-neon "hacker" clichés |
| **Codecademy / LeetCode** | Structured paths, progress dashboards | Sterile corporate dashboards; status-anxiety leaderboards |
| **Mistral / editorial-engineering sites** | Sharp geometry, single accent, monospace labels, grid lines | Decorative brutalism; texture for texture's sake |
| **Terminal / TUI (e.g. opencode)** | Honesty, density, signal over chrome | Unusable density on mobile |

## 5. Constraints (non-negotiable — from tech docs)
| # | Constraint | Design consequence |
|---|---|---|
| C1 | **Self-contained** app; no CDN, no remote fonts, no runtime content fetch | Fonts + all imagery/animations **bundled**; budget per asset; no web-only tricks |
| C2 | Next.js **static export** + Capacitor (Android-first, iOS later) | Client-only rendering; safe-area/notch; keyboard-aware layouts |
| C3 | Bundle budget **≤260KB JS**, Lottie **≤1MB total** | Prefer SVG + CSS motion over heavy raster/Lottie; curate animations |
| C4 | **Offline-first**, works with network removed | No loading states that imply network; local "AI-assisted" states handled gracefully |
| C5 | **WCAG 2.1 AA** baseline; 200% font scale; reduced motion | Semantic tokens per theme; contrast gates; font-scale-safe layouts |
| C6 | **Light + dark** both first-class | Semantic color layer, not inverted hexes |
| C7 | LLM features are **additive** and must be labelled "AI-assisted" | A distinct, honest visual treatment for AI-sourced content |
| C8 | Terminal-integration labs (paste & verify) | Code/paste/mono UI primitives are core, not an afterthought |

## 6. Design principles (decision rules)
1. **Artifacts, not attendance.** Every milestone earns a visible object; progress UI shows *what you made*.
2. **Signal over decoration.** If an element doesn't inform or afford an action, cut it (flat authority).
3. **Sharp precision.** Zero-radius primary surfaces, hairline rules, grid lines = engineering exactness.
4. **One voltage.** A single accent (`#ff5229`) marks *brand, action, and mastery* — never more than one at once.
5. **Progressive disclosure.** Show 3–5 things; reveal depth on intent (respects working memory).
6. **Mercy by design.** Wrong answers and broken streaks are recoverable; no punitive red walls.
7. **Current, not timeless.** Surfaces make version/"verified-against" freshness legible.
8. **Two motivations, one bar.** Achiever and Explorer views differ in color energy, not in rigor.
9. **Honest AI.** AI-assisted output is always tagged and never masquerades as ground truth.
10. **Motion = meaning.** Animation explains state change (unlock, pass, level) and is skippable.

## 7. Success metrics (design KPIs)
| Metric | Target | Why |
|---|---|---|
| Onboarding completion | ≥80% | The "understand dip" guardrail |
| First win in session 1 | ≥70% of new learners | On-ramp shape (Report 05 §7) |
| D7 streak retention | ≥30% | Habit threshold (gamification research) |
| Checkpoint pass on 2nd+ attempt | ≥65% | Retry is kind and real (mastery, not memorization) |
| Dark-mode adoption | ≥45% | Comfort/eye-strain; expected default-capable |
| A11y audit | 0 critical findings; all text ≥4.5:1 | Baseline, not bonus |
| Perceived credibility (survey) | ≥4.2/5 "made by real engineers" | Brand promise |

## 8. Scope
**In:** brand platform, logo system, color/type/tokens, iconography, illustration + Lottie direction,
core UX flows, component library, gamification visuals, accessibility & motion rules, asset
production plan, living brand book.

**Out (this phase):** marketing website layouts, App Store screenshot copywriting, paid-media
creative, film/video brand spot (motion *system* defined, spot deferred), legal trademark clearance.

## 9. Iteration plan
- **Iteration 1 (`00`–`04`):** research findings → strategy → identity → tokens → asset inventory.
- **Iteration 2 (`05`–`10`):** UX architecture → components → gamification system → a11y/motion/content → production plan → brand book.

## 10. Open decisions
1. **Masterbrand name** — "AI Forge" vs "AiLevel" (see `01` §4).
2. Logo direction approval (symbol: anvil+spark vs abstract mark vs monogram).
3. Portrait/landscape asset coverage priority (Android-first confirmed).
