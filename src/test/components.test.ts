/**
 * TEST-003 — component tests for the pure UI primitives (`src/lib/ui/`).
 *
 * Rendered through the zero-dependency SSR harness (`helpers/ssr.ts`):
 * real `react-dom/server` markup, real assertions. These tests pin the
 * design-system contracts the screens rely on: every variant/size/tone map
 * must resolve (no `undefined` leaking into class output), interactive
 * states must carry their a11y attributes, and numeric components must
 * clamp instead of emitting NaN.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { importTsx } from "./helpers/ssr.ts";

type FC = (props: Record<string, unknown>) => ReactElement;

const Button = (await importTsx<{ Button: FC }>("src/lib/ui/Button.tsx")).Button;
const TagMod = await importTsx<{ Tag: FC; StatusDot: FC }>("src/lib/ui/Tag.tsx");
const CardMod = await importTsx<{ Card: FC }>("src/lib/ui/Card.tsx");
const ProgressMod = await importTsx<{ ProgressBar: FC }>("src/lib/ui/ProgressBar.tsx");
const SectionMod = await importTsx<{ SectionLabel: FC; GridUnderlay: FC }>(
  "src/lib/ui/SectionLabel.tsx",
);

const { Tag, StatusDot } = TagMod;
const { Card } = CardMod;
const { ProgressBar } = ProgressMod;
const { SectionLabel, GridUnderlay } = SectionMod;

function markup(node: ReactElement): string {
  return renderToStaticMarkup(node);
}

function assertClean(html: string, what: string) {
  assert.ok(!html.includes("undefined"), `${what}: no unresolved map key leaks into markup`);
  assert.ok(!html.includes("NaN"), `${what}: no NaN leaks into markup`);
  assert.ok(html.length > 0, `${what}: renders non-empty markup`);
}

// ---------------------------------------------------------------------------
// harness sanity
// ---------------------------------------------------------------------------

test("TEST-003: harness renders a real button element with children", () => {
  const html = markup(Button({ children: "Save" }));
  assertClean(html, "Button");
  assert.ok(html.startsWith("<button"), "renders a <button>");
  assert.ok(html.includes(">Save</button>"), "children survive the render");
});

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------

test("TEST-003: Button resolves every variant and size map", () => {
  const variants = ["primary", "brand", "secondary", "ghost", "danger"] as const;
  const tokens = [
    "action-bg",
    "action-brand-bg",
    "hairline-strong",
    "surface-3",
    "text-error",
  ];
  variants.forEach((variant, i) => {
    const html = markup(Button({ children: "x", variant }));
    assertClean(html, `Button variant ${variant}`);
    assert.ok(html.includes(tokens[i]), `variant ${variant} carries its signature token`);
  });
  const sizes: Array<[string, string]> = [
    ["sm", "h-8"],
    ["md", "h-11"],
    ["lg", "h-13"],
  ];
  for (const [size, token] of sizes) {
    const html = markup(Button({ children: "x", size }));
    assertClean(html, `Button size ${size}`);
    assert.ok(html.includes(token), `size ${size} carries ${token}`);
  }
});

test("TEST-003: Button disabled and loading states are honest", () => {
  const disabled = markup(Button({ children: "x", disabled: true }));
  assert.ok(disabled.includes("disabled"), "disabled renders the disabled attribute");

  const loading = markup(Button({ children: "Go", loading: true, leadingIcon: "ICON" }));
  assertClean(loading, "Button loading");
  assert.ok(loading.includes("disabled"), "loading disables the button");
  assert.ok(loading.includes('aria-busy="true"'), "loading sets aria-busy");
  assert.ok(loading.includes("animate-spin"), "loading shows the spinner");
  assert.ok(!loading.includes("ICON"), "loading replaces the leading icon with the spinner");

  const icons = markup(
    Button({ children: "Go", leadingIcon: "L", trailingIcon: "T" }),
  );
  assert.ok(
    icons.indexOf(">LGoT<") !== -1,
    "leading icon, children and trailing icon render in order",
  );
});

test("TEST-003: Button spreads extra props (type, aria-label)", () => {
  const html = markup(
    Button({ children: "Save key", type: "submit", "aria-label": "Save Gemini key" }),
  );
  assert.ok(html.includes('type="submit"'), "type passes through");
  assert.ok(html.includes('aria-label="Save Gemini key"'), "aria-label passes through");
});

// ---------------------------------------------------------------------------
// Tag + StatusDot
// ---------------------------------------------------------------------------

test("TEST-003: Tag resolves every tone map", () => {
  const tones: Array<[string, string]> = [
    ["neutral", "hairline-strong"],
    ["success", "status-success"],
    ["warning", "status-warning"],
    ["error", "status-error"],
    ["info", "status-info"],
    ["brand", "border-brand"],
    ["ai", "ai-border"],
  ];
  for (const [tone, token] of tones) {
    const html = markup(Tag({ children: "AI assist active", tone }));
    assertClean(html, `Tag tone ${tone}`);
    assert.ok(html.startsWith("<span"), "Tag renders a span");
    assert.ok(html.includes("AI assist active"), "Tag keeps its text");
    assert.ok(html.includes(token), `tone ${tone} carries ${token}`);
  }
});

test("TEST-003: StatusDot is aria-hidden with per-tone color", () => {
  const html = markup(StatusDot({ tone: "success" }));
  assert.ok(html.includes('aria-hidden="true"'), "dot is hidden from AT");
  assert.ok(html.includes("status-success"), "success dot uses the success color");
});

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

test("TEST-003: Card renders eyebrow, title, body wrap and footer", () => {
  const html = markup(
    Card({
      eyebrow: "DATA",
      title: "Reset all progress",
      footer: "Cannot be undone.",
      children: "Body copy.",
    }),
  );
  assertClean(html, "Card full");
  assert.ok(html.includes("DATA"), "eyebrow renders");
  assert.ok(html.includes("<h3"), "title renders as a heading");
  assert.ok(html.includes("Body copy."), "children render");
  assert.ok(html.includes("Cannot be undone."), "footer renders");
});

test("TEST-003: Card interactive and accent flags toggle their classes", () => {
  const plain = markup(Card({ children: "x" }));
  assert.ok(!plain.includes("<h3"), "no title ⇒ no heading, children pass through");
  const interactive = markup(Card({ children: "x", interactive: true }));
  assert.ok(interactive.includes("hover:border-hairline-strong"), "interactive adds hover affordance");
  const accent = markup(Card({ children: "x", accent: true }));
  assert.ok(accent.includes("border-l-brand"), "accent adds the brand rail");
});

// ---------------------------------------------------------------------------
// ProgressBar
// ---------------------------------------------------------------------------

test("TEST-003: ProgressBar exposes a labelled progressbar role", () => {
  const html = markup(ProgressBar({ value: 30, max: 100, label: "XP" }));
  assertClean(html, "ProgressBar");
  assert.ok(html.includes('role="progressbar"'), "role present");
  assert.ok(html.includes('aria-valuenow="30"'), "current value exposed");
  assert.ok(html.includes('aria-valuemin="0"'), "min exposed");
  assert.ok(html.includes('aria-valuemax="100"'), "max exposed");
  assert.ok(html.includes('aria-label="XP"'), "label exposed");
  assert.ok(html.includes("30/100"), "value text renders");
  assert.ok(html.includes("width:30%"), "fill width matches the ratio");
});

test("TEST-003: ProgressBar clamps instead of leaking bad math", () => {
  const over = markup(ProgressBar({ value: 250, max: 100 }));
  assert.ok(over.includes("width:100%"), "overflow clamps to 100%");
  const under = markup(ProgressBar({ value: -5, max: 100 }));
  assert.ok(under.includes("width:0%"), "negative clamps to 0%");
  const zeroMax = markup(ProgressBar({ value: 10, max: 0 }));
  assertClean(zeroMax, "ProgressBar zero max");
  assert.ok(zeroMax.includes("width:0%"), "zero max renders 0%, never NaN");
  const mastery = markup(ProgressBar({ value: 50, variant: "mastery", size: "lg", showValue: false }));
  assert.ok(mastery.includes("--mastery"), "mastery variant uses mastery tokens");
  assert.ok(mastery.includes("h-3"), "lg size maps height");
  assert.ok(!mastery.includes("50/100"), "showValue=false hides the value text");
});

// ---------------------------------------------------------------------------
// SectionLabel + GridUnderlay
// ---------------------------------------------------------------------------

test("TEST-003: SectionLabel renders text with a rule, GridUnderlay hides", () => {
  const html = markup(SectionLabel({ children: "AI ASSIST · OPTIONAL" }));
  assertClean(html, "SectionLabel");
  assert.ok(html.includes("AI ASSIST · OPTIONAL"), "label text renders");
  assert.ok(html.includes("bg-hairline"), "rule renders beside the text");
  const under = markup(GridUnderlay({}));
  assert.ok(under.includes('aria-hidden="true"'), "underlay is hidden from AT");
});
