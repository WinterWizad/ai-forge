# AI Forge — 07: Gamification Visual System

> How motivation is *drawn*. Grounded in the research (meaningful > cosmetic gamification): progress
> must map to real capability, celebration is earned and brief, and failure is merciful. This doc
> defines the map, nodes, XP, streaks, badges, bosses, review ghosts, and the two motivation voices.

---

## 1. Philosophy → visual rules
| Principle | Visual consequence |
|---|---|
| Mastery, not vanity | Every meter maps to a skill or artifact; no "points for logging in" |
| Earned celebration | Ceremonies trigger only on real achievement; ≤900ms; skippable |
| Mercy | Failure uses warning/neutral tones, not full-screen red; retries look constructive |
| Meaningful choice | Branches are shown as genuine forks with trade-offs, not fake paths |
| Two motivations, one bar | Achiever = progress/rank energy; Explorer = discovery/quest energy; identical rigor |

## 2. The Forge Map (spatial model)
- **Layout:** tracks (T1–T7) as **columns/regions**; levels as **nodes** on a connected path; gates as larger **gate nodes**; branch fork after T3→(T4 flagship | T5/T6/T7).
- **Node states:** `locked` (hairline outline, muted, padlock) · `ready` (hairline + orange dot) · `active` (2px orange ring, pulse ≤2 cycles) · `done` (success check + solid node) · `gate` (diamond shape) · `boss` (shield/crown shape).
- **Path:** the "Trace" line — 1px hairline, becomes orange for the traversed segment (progress you can see).
- **Reading order:** top→bottom, left→right; a11y = the same tree exposed as an ordered list of links.
- **Legend** always available (mono): what each node shape means.

## 3. XP & leveling visuals
- **XP meter:** bar + tabular mono number; fills with `--xp-fill`; a 1px orange notch marks the next level threshold.
- **Level badge:** mono `LV 07` chip; level-up ceremony uses **The Strike** (anvil → spark burst → number clang).
- **XP sources are labelled** (lesson / lab / checkpoint / project) so points feel earned, not arbitrary.
- **No XP decay**, no purchasable XP.

## 4. Streaks (habit with mercy)
- **StreakFlame:** small flame icon + mono day count; intensity tiers (ember → flame → forge) by length, not color alone (add tick marks).
- **Streak Save (shield):** earned at milestones; auto-applies to protect a missed day; shows "Shield used — streak kept" toast.
- **Break behavior:** never a guilt screen; show "Streaks bend, they don't break you" + immediate "start again today" action.
- **Calendar heat strip:** weekly strip of hairline cells; filled = active; reduced-motion safe.

## 5. Badges (tiers + meaning)
- **Tiers:** `bronze` → `steel` → `gold` → `forge` (4 SVG frames; differentiated by frame + label, not hue alone).
- **Categories:** track completion, skill mastery, artifact/portfolio, streak, community/cohort (later), secret/explorer.
- **BadgeCard:** frame + artwork + title + one-line "why you earned it" + date. Always **evidence-linked** (tap → the artifact/checkpoint that earned it).
- **Anti-badge:** no badge for trivial actions; no badge counts used as a leaderboard of vanity.

## 6. Quests (Explorer voice)
- **QuestCard:** label `QUEST` + title + objective + optional reward (field note, sandbox key, badge).
- Quests are **optional** and never block the main path; they expand the world (sandbox, challenge labs, deep-dives).
- Visual: dashed hairline border + compass glyph to distinguish from core path cards.

## 7. Bosses & capstones (Achiever voice)
- **BossFrame:** full-screen, dark surface, mono mission brief, multi-part scenario, timer optional/off by default.
- **Pass:** gate-open animation + seal; **fail:** constructive debrief (what to review, retry path), no shame.
- **Capstone/graduation:** restrained confetti (P2) + **"forged" seal** on the portfolio; exportable certificate.

## 8. Review ghosts (spaced repetition, made tangible)
- **ReviewGhost:** a faint, hairline outline of a previously completed node appears when its review is due; tapping runs the review set.
- Metaphor: your past work "haunting" the map = memory needing refresh. Non-scary, quiet.
- **Review queue** (Practice tab): due items as a list with mastery recency; completing restores the node to solid.

## 9. The Floor (leaderboard, opt-in)
- **Off by default.** When enabled, shows a local/cohort board by **mastery & artifacts**, not raw XP time.
- **FloorRow:** rank · avatar (monogram) · name · mastery score · artifacts. Anti-toxicity: no global shaming, no last-place highlight, no paid boosts.

## 10. Two motivation voices (one system)
| Aspect | Achiever view | Explorer view |
|---|---|---|
| Accent energy | Orange-forward, rank/level prominence | Calmer, discovery/quest prominence |
| Home emphasis | XP, next gate, streak | Quest board, sandbox, field notes |
| Celebrations | Levels, ranks, boss seals | Discoveries, new regions, lore/field notes |
| Shared | Same map, same rigor, same mastery bar | Same |

Toggle is a **setting + onboarding signal**; visuals re-weight, never fork the curriculum.

## 11. Motion & ceremony budget
- Ceremonies: level-up, gate open, badge unlock, streak ignition, first deploy, capstone — **≤7 total**, each ≤900ms, skippable, reduced-motion → 200ms opacity.
- Micro-feedback: spark strike 120ms on any successful forge.
- **Never** looping decorative animation on the map (battery + attention + budget).

## 12. Integrity rules (tie to product principles)
- No gamified element may gate learning behind time/pay; no artificial scarcity.
- No XP/streak for merely opening the app.
- Every badge/meter is traceable to a **real artifact or demonstrated skill**.
- Gamification is **off-able**: a "quiet mode" reduces ceremonies to plain confirmations for users who want focus.
