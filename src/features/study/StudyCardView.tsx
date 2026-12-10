import { ArrowUpRight, BookOpen, ListChecks, Footprints, Tag as TagIcon } from "lucide-react";
import { Tag } from "@/lib/ui/Tag";
import type { StudyCard } from "@/types";

export function StudyCardView({ study }: { study: StudyCard }) {
  return (
    <div className="space-y-4">
      <section>
        <p className="label-mono flex items-center gap-1.5 text-[10px] text-text-muted">
          <TagIcon className="size-3" aria-hidden="true" /> KEY TERMS · FR-030
        </p>
        <dl className="mt-2 space-y-2">
          {study.keyTerms.map((k, i) => (
            <div key={i} className="border border-hairline bg-surface-1 p-3">
              <dt className="text-sm font-semibold tracking-tight">{k.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-text-secondary">{k.def}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <p className="label-mono flex items-center gap-1.5 text-[10px] text-text-muted">
          <ListChecks className="size-3" aria-hidden="true" /> CHEAT LINES
        </p>
        <ul className="mt-2 space-y-1.5">
          {study.cheatLines.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-text-primary">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <p className="label-mono flex items-center gap-1.5 text-[10px] text-text-muted">
          <Footprints className="size-3" aria-hidden="true" /> RUN BOOK
        </p>
        <ol className="mt-2 space-y-1.5">
          {study.runBook.map((s, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-primary">
              <span className="label-mono mt-px shrink-0 text-[11px] text-brand">{i + 1}.</span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <p className="label-mono flex items-center gap-1.5 text-[10px] text-text-muted">
          <BookOpen className="size-3" aria-hidden="true" /> POINTERS · SELF-STUDY ENDPOINTS
        </p>
        <ul className="mt-2 space-y-2">
          {study.pointers.map((p, i) => (
            <li key={i}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${p.why ?? p.label} in a new tab`}
                className="group flex items-start gap-2 border border-hairline bg-surface-1 p-3 transition-colors hover:border-hairline-strong"
              >
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-tight group-hover:underline">{p.label}</span>
                  {p.why && <span className="mt-0.5 block text-xs text-text-muted">{p.why}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center gap-2">
          <Tag>↗ opens new tab</Tag>
          <span className="text-[11px] text-text-muted">Nothing here is an API key; pointers are docs, not secrets.</span>
        </div>
      </section>
    </div>
  );
}

export function StudyHeaderTag() {
  return (
    <Tag tone="brand">
      <BookOpen className="mr-1 size-3" aria-hidden="true" /> STUDY
    </Tag>
  );
}