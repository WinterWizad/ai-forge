# AI Forge — 03: Design Tokens

> The implementable source of truth. Three layers: **primitive → semantic → component**. Every
> component in `06` references semantic tokens only, so light/dark and future themes are a mapping
> change, not a rewrite. Target: CSS custom properties (Tailwind v4 CSS-first config).

---

## 1. Token architecture
```
primitive (raw values, never used directly in components)
   └─ semantic (role-based: bg/surface/text/border/action/status; theme-mapped)
        └─ component (button.bg, card.border, map.node.locked …)
```

## 2. Color — primitives
```css
:root {
  /* canvas / paper */
  --p-canvas: #fbfbf8;
  --p-paper:  #ffffff;
  --p-ink:    #000000;

  /* brand */
  --p-brand:       #ff5229;
  --p-brand-hover: #e8471f;
  --p-brand-press: #cf3f1a;
  --p-brand-soft:  #ffe9e2;   /* tint for fills */

  /* hairlines */
  --p-hairline:  #e5e5e5;
  --p-hairline-strong: #d4d4d4;

  /* grays */
  --p-gray-50:#f9f9f9; --p-gray-100:#f3f3f3; --p-gray-200:#e5e5e5; --p-gray-300:#d4d4d4;
  --p-gray-400:#a3a3a3; --p-gray-500:#737373; --p-gray-600:#525252; --p-gray-700:#404040;
  --p-gray-800:#262626; --p-gray-900:#171717;

  /* status */
  --p-success:#16a34a; --p-warning:#d97706; --p-error:#dc2626; --p-info:#2563eb;
  --p-success-soft:#dcfce7; --p-warning-soft:#fef3c7; --p-error-soft:#fee2e2;
}
```

## 3. Color — semantic (LIGHT theme, default)
```css
:root, [data-theme="light"] {
  /* backgrounds & surfaces (elevation 0→3) */
  --bg:            var(--p-canvas);
  --surface-0:     var(--p-canvas);
  --surface-1:     var(--p-paper);
  --surface-2:     var(--p-gray-50);
  --surface-3:     var(--p-gray-100);

  /* text */
  --text-primary:   var(--p-ink);
  --text-secondary: var(--p-muted, #666666);
  --text-muted:     #737373;
  --text-inverse:   #ffffff;
  --text-on-brand:  #ffffff;

  /* borders */
  --border:        var(--p-hairline);
  --border-strong: var(--p-hairline-strong);
  --border-focus:  var(--p-brand);

  /* action */
  --action-bg:        var(--p-ink);         /* primary = black (flat authority) */
  --action-fg:        #ffffff;
  --action-hover:     #1a1a1a;
  --action-brand-bg:  var(--p-brand);       /* accent CTA, use once per view */
  --action-brand-fg:  #ffffff;
  --action-disabled-bg:#e5e5e5;
  --action-disabled-fg:#a3a3a3;

  /* status */
  --status-success: var(--p-success);
  --status-warning: var(--p-warning);
  --status-error:   var(--p-error);
  --status-info:    var(--p-info);

  /* mastery / progress */
  --mastery:        var(--p-brand);
  --mastery-track:  var(--p-gray-200);
  --xp-fill:        var(--p-ink);
  --xp-track:       var(--p-gray-200);

  /* AI-assisted tag */
  --ai-bg:   #eef2ff;
  --ai-fg:   #3730a3;
  --ai-border:#c7d2fe;
}
```

## 4. Color — semantic (DARK theme)
Dark is **not inverted**: surfaces lighten with elevation/interaction; brand lifts for contrast.
```css
[data-theme="dark"] {
  --bg:        #0e0e0d;
  --surface-0: #0e0e0d;
  --surface-1: #171716;
  --surface-2: #1f1f1e;
  --surface-3: #2a2a28;

  --text-primary:   #f5f5f2;
  --text-secondary: #b5b5b0;
  --text-muted:     #8a8a85;
  --text-inverse:   #0e0e0d;
  --text-on-brand:  #0e0e0d;   /* dark text on orange for AA at large sizes where needed */

  --border:        #2e2e2c;
  --border-strong: #3d3d3a;
  --border-focus:  #ff6b47;

  --action-bg:        #f5f5f2;   /* primary = light ink */
  --action-fg:        #0e0e0d;
  --action-hover:     #ffffff;
  --action-brand-bg:  #ff6b47;
  --action-brand-fg:  #0e0e0d;
  --action-disabled-bg:#2a2a28;
  --action-disabled-fg:#5a5a56;

  --status-success:#4ade80; --status-warning:#fbbf24; --status-error:#f87171; --status-info:#60a5fa;

  --mastery:        #ff6b47;
  --mastery-track:  #2e2e2c;
  --xp-fill:        #f5f5f2;
  --xp-track:       #2e2e2c;

  --ai-bg: #1e1b4b; --ai-fg: #c7d2fe; --ai-border: #3730a3;
}
```

### Contrast gates (must pass before ship)
| Pair | Target |
|---|---|
| `text-primary` on `surface-1` | ≥ 15:1 |
| `text-secondary` on `surface-1` | ≥ 4.5:1 |
| `--action-brand-fg` on `action-brand-bg` | ≥ 4.5:1 (light) / ≥ 7:1 (dark) |
| status colors on their surface | ≥ 4.5:1 |
| non-text (borders/focus/controls) | ≥ 3:1 |

## 5. Typography tokens
```css
:root {
  --font-display: 'Inter', system-ui, -apple-system, sans-serif;
  --font-body:    'Inter', system-ui, -apple-system, sans-serif;
  --font-mono:    'JetBrains Mono', ui-monospace, 'Fira Code', monospace;

  --fw-light:300; --fw-regular:400; --fw-medium:500; --fw-semibold:600; --fw-bold:700;

  --text-display1:3rem;      /* 48 */
  --text-display2:2.25rem;   /* 36 */
  --text-h1:1.875rem;        /* 30 */
  --text-h2:1.5rem;          /* 24 */
  --text-h3:1.25rem;         /* 20 */
  --text-body:1rem;          /* 16 */
  --text-body-sm:0.875rem;   /* 14 */
  --text-label:0.75rem;      /* 12 */
  --text-micro:0.625rem;     /* 10 */

  --leading-tight:1.15; --leading-snug:1.3; --leading-normal:1.5; --leading-relaxed:1.65;
  --tracking-tight:-0.02em; --tracking-normal:0; --tracking-wide:0.04em; --tracking-widest:0.1em;
}
```
**Fluid option (recommended):** `clamp()` on display/h1 for 320→480px screens; never below 16px body.

## 6. Spacing, radius, border, shadow, z-index
```css
:root {
  --space-0:0; --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:20px;
  --space-6:24px; --space-8:32px; --space-10:40px; --space-12:48px; --space-16:64px;
  --space-20:80px; --space-24:96px;

  --radius-none:0; --radius-sm:2px; --radius-md:4px; --radius-lg:8px; --radius-full:9999px;

  --bw-hairline:1px; --bw-strong:2px;

  --shadow-none:none;
  --shadow-xs:0 1px 2px rgba(0,0,0,.05);
  --shadow-sm:0 1px 3px rgba(0,0,0,.10);
  --shadow-md:0 6px 16px rgba(0,0,0,.10);
  --shadow-focus:0 0 0 2px var(--border-focus); /* + 2px offset */

  --z-base:0; --z-sticky:100; --z-overlay:200; --z-modal:300; --z-toast:400; --z-boss:500;
}
```

## 7. Motion tokens
```css
:root {
  --dur-instant:80ms; --dur-micro:120ms; --dur-base:200ms; --dur-emphasis:320ms; --dur-ceremony:480ms;
  --ease-standard:cubic-bezier(0.2,0,0,1);
  --ease-exit:cubic-bezier(0.4,0,1,1);
  --ease-spring:cubic-bezier(0.34,1.56,0.64,1); /* celebrate only */
}
@media (prefers-reduced-motion: reduce){
  :root{ --dur-instant:1ms; --dur-micro:1ms; --dur-base:1ms; --dur-emphasis:1ms; --dur-ceremony:1ms; }
}
```

## 8. Layout & breakpoints
```css
:root {
  --bp-sm:640px; --bp-md:768px; --bp-lg:1024px; --bp-xl:1280px; --bp-2xl:1536px;
  --container-max:1200px;
  --grid-module:20px;         /* the forge grid pattern */
  --safe-top:env(safe-area-inset-top); --safe-bottom:env(safe-area-inset-bottom);
  --tap-min:44px;             /* minimum touch target */
}
```

## 9. Component token examples (used by `06`)
```css
:root{
  --btn-primary-bg:var(--action-bg); --btn-primary-fg:var(--action-fg);
  --btn-radius:var(--radius-none); --btn-pad-y:var(--space-3); --btn-pad-x:var(--space-6);
  --card-bg:var(--surface-1); --card-border:var(--border); --card-radius:var(--radius-none);
  --input-bg:var(--surface-1); --input-border:var(--border); --input-focus:var(--border-focus);
  --node-locked-fg:var(--text-muted); --node-ready-border:var(--border-strong);
  --node-active:var(--mastery); --node-done-bg:var(--status-success);
}
```

## 10. Tailwind v4 mapping notes
- Expose tokens via `@theme` in the CSS-first config; map `--color-bg`, `--color-surface-1`,
  `--color-text-primary`, etc., so utilities like `bg-surface-1 text-text-primary` exist.
- **No raw hex in components.** CI grep forbids `#rrggbb` outside the token file (`NFR-MAINT-003`).
- Theme switching = `data-theme` on `<html>`; persisted via `StorageAdapter` (tech doc 04).
