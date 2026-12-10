# AI Forge — 05: UX Architecture & Flows

> Information architecture, navigation model, and the key flows — each mapped to product FRs and the
> self-contained/offline constraints. Mobile-first (Android), scales up to web/desktop.

---

## 1. Experience model
The product is a **journey around one loop**, wrapped in a **map** (orientation) and a **portfolio**
(proof):
```
        ┌──────────────── THE FORGE MAP (orientation / navigation) ───────────────┐
        │                                                                          │
  ONBOARD → LEARN → PRACTICE → LAB → CHECKPOINT → PROJECT → BOSS/CAPSTONE → PORTFOLIO
        │      (micro)   (quiz)   (terminal)  (gate)      (artifact)   (celebration)  │
        └─────────────── SPIRAL REVIEW + FIELD NOTES feed back in ─────────────────┘
```
Design job: make **where am I / what's next / what did I earn** answerable in one glance, offline.

## 2. Navigation architecture
**Bottom tab bar (mobile) / left rail (≥lg):** 5 destinations.
| Tab | Purpose | FR |
|---|---|---|
| **Home** | Today's next step, streak, active quest, resume CTA | FR-010, FR-030 |
| **Map** | Track/level tree, gates, branch choice | FR-020, FR-021 |
| **Practice** | Spaced review queue, quests, sandbox | FR-040, FR-060 |
| **Build** | Labs, projects, portfolio, verifier | FR-050, FR-070 |
| **Profile** | XP, badges, stats, settings, AI key, theme | FR-080, FR-090 |

Rules: 5 items max (progressive disclosure); active tab uses filled icon + orange 2px indicator;
tab bar respects `--safe-bottom`; on ≥lg the rail is 72px with mono labels.

**Global chrome:** top app bar = back (contextual) + title (mono label) + one contextual action;
no hamburger menus; no nested tabs deeper than 2 levels; every screen reachable in ≤3 taps from Home.

## 3. Screen inventory (MVP)
| ID | Screen | Key elements | FR |
|---|---|---|---|
| S01 | Onboarding | 4 steps: goal, baseline quiz, track pick, time budget | FR-001–004 |
| S02 | Home / Today | next-step card, streak, XP, active quest, review nudge | FR-010 |
| S03 | Forge Map | track columns, level nodes, gates, branch fork | FR-020/021 |
| S04 | Lesson | content blocks, code, inline check, field-note capture | FR-030 |
| S05 | Practice / Quiz | question types, immediate feedback, explanation | FR-040 |
| S06 | Lab (terminal) | task brief, paste zone, run/verify, golden-question results | FR-050 |
| S07 | Checkpoint | timed/untimed gate, mastery bar, retry (varied items) | FR-041 |
| S08 | Project workspace | requirements, artifact checklist, self/auto checks, submit | FR-070 |
| S09 | Boss / Capstone | multi-part scenario, celebration, seal | FR-072 |
| S10 | Portfolio | earned artifacts, export/share (local) | FR-071 |
| S11 | Profile & Stats | XP graph, badges, streak calendar, mastery radial | FR-080 |
| S12 | Settings | theme, font scale, motion, sound/haptics, AI key (BYOK), data export/reset | FR-090 |
| S13 | AI-assist panel | "AI-assisted" suggestions, always tagged | FR-006/007 |

## 4. Key flows

### 4.1 Onboarding → first win (the churn guardrail)
```
Splash(grid pulse, ≤800ms, offline-safe)
 → Step 1 Goal (chips) → Step 2 Baseline (5 quick items, no penalty)
 → Step 3 Track (T1 pre-selected; T4 flagged "flagship") → Step 4 Time budget (slider)
 → Generated path preview (mono list) → FIRST LESSON auto-opened
 → First win: "You shipped a 1-line agent" → XP + spark strike → lands on Home with next step.
```
Rules: no account, no network, ≤90s; every step skippable-but-remembered; progress saved per tap
(`StorageAdapter`), so a kill mid-onboarding resumes.

### 4.2 The learn loop (one level)
```
Map node (ready) → Lesson (read → inline check) → Practice (3–5 items, mercy feedback)
 → Lab (terminal: brief → paste → verify → results) → [gate?] Checkpoint (≥75%)
 → Project artifact → node flips to DONE + spark → Map advances → review items scheduled.
```
- **Gate logic:** checkpoint pass = 75%; on fail, show *what to review* + schedule retry with **varied items** (FR-041). Never a punitive dead-end.
- **Resume:** Home always shows "Continue: <exact step>".

### 4.3 Practice / spaced review
```
Practice tab → Review queue (due items) + Quest board (optional) + Sandbox (explorer)
 → answer → immediate explanation (right or wrong) → item rescheduled (spacing algo)
```
Explorer voice: free-roam sandbox unlocked after T1 gate; achiever voice: quests + leaderboard (opt-in).

### 4.4 BYOK (optional, additive)
```
Settings → "AI-assisted help" toggle (default OFF) → paste key → validate (one bounded request)
 → success: "AI-ASSIST" surfaces appear (tagged) ; failure/timeout: silent fallback to core
 → "Remove key" wipes it + disables all egress.
```
Visual rule: AI-assist elements use `--ai-*` tokens + `AI-ASSIST` mono tag; never auto-insert into artifacts; always "verify" affordance.

### 4.5 Portfolio & export
```
Build → Portfolio → artifact cards (title, date, "verified" seal, score)
 → open artifact (detail) → export (local file / copy) ; share sheet if OS allows
```
Fully local; no upload.

> **v1 scope note (M6 shipped):** portfolio renders the graduation bar + XP timeline + artifact
> cards with the provenance footer; the local-file export / share-sheet step is a beta follow-up.

## 5. State & edge handling (design)
| State | Treatment |
|---|---|
| Offline | Normal — no network banners except for AI-assist (which shows "needs connection" inline, non-blocking) |
| Empty | Illustration + one clear action (never a dead screen) |
| Loading | Forge-grid pulse; **no fake network spinners** (local reads are instant) |
| Error | Plain language, "what to do", retry; never a stack trace |
| Long content | Progressive disclosure, collapse, sticky mono section labels |
| Interrupted | Everything auto-saves; resume card on Home |

## 6. Responsive behavior
| Breakpoint | Layout |
|---|---|
| <640 (phone) | Single column; bottom tabs; 16px gutters; full-screen labs |
| 640–1023 (tablet) | Two-pane (map+detail); rail nav optional |
| ≥1024 (desktop/web) | Left rail + content + right context panel (field notes / stats); keyboard shortcuts (⌘K search, `?` help) |
| Landscape phone | Labs/lessons go two-pane (brief | terminal) |

## 7. Keyboard & assistive interaction
- Full keyboard operability (tab order = visual order); visible focus (`--shadow-focus`).
- Shortcuts (desktop): `n` next, `r` review, `⌘K` search, `?` shortcut sheet.
- Screen-reader landmarks per screen; live regions for verify results and XP changes.

## 8. Anti-patterns we explicitly avoid
- Paywalled "hearts" that block learning; countdown pressure on lessons.
- Dark patterns (fake urgency, guilt notifications).
- Modals-on-modals; deep tab nesting.
- Leaderboards shown by default (opt-in only, "the Floor").
- Any required network step to progress.
