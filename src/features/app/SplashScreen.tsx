import { GridUnderlay } from "@/lib/ui/SectionLabel";

export function SplashScreen() {
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-surface-0">
      <GridUnderlay />
      <div className="relative flex flex-col items-center gap-4">
        <div className="spark-glow grid size-16 place-items-center border border-ink bg-ink text-2xl font-bold text-brand">
          AF
        </div>
        <p className="text-lg font-bold tracking-tight">AI FORGE</p>
        <p className="label-mono text-text-muted">loading the forge</p>
        <span
          aria-hidden="true"
          className="anim-spin mt-2 size-5 rounded-full border-2 border-hairline-strong border-t-brand"
        />
      </div>
    </div>
  );
}