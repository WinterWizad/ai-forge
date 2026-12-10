import { Button, Card, ProgressBar, SectionLabel, Tag } from "@/lib/ui";
import { ThemeToggle } from "@/lib/ui/ThemeToggle";

const palette = ["var(--bg)", "var(--surface-1)", "var(--text-primary)", "var(--p-brand)", "var(--border)", "var(--status-success)", "var(--status-error)"];

export default function Preview() {
  return (
    <main className="mx-auto max-w-[var(--container-max)] px-4 py-8 sm:px-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center border border-ink bg-ink text-sm font-bold text-brand">
            AF
          </span>
          <p className="text-sm font-bold tracking-tight">AI FORGE · brand preview</p>
        </div>
        <ThemeToggle />
      </header>

      <section className="mt-10">
        <SectionLabel>Palette</SectionLabel>
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-7">
          {palette.map((c) => (
            <div key={c} className="border border-hairline">
              <div className="h-12" style={{ background: c }} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionLabel>Buttons · cards · meters</SectionLabel>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="brand">Brand</Button>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card eyebrow="LEVEL 07" title="3,140 XP">
            <ProgressBar value={140} max={250} label="Next level" />
          </Card>
          <Card eyebrow="STATUS" title="All states">
            <div className="flex flex-wrap gap-2">
              <Tag tone="success">PASS</Tag>
              <Tag tone="warning">WARN</Tag>
              <Tag tone="error">FAIL</Tag>
              <Tag tone="ai">AI-ASSIST</Tag>
              <Tag tone="brand">BRAND</Tag>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}