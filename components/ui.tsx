import type { MeterKey, Meters } from "@/lib/types";
import { meterMeta } from "@/lib/types";

export function Rule({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`rule-label ${className}`}>{children}</div>;
}

export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-md border border-line-soft bg-panel/80 paper ${className}`}
    >
      {children}
    </section>
  );
}

const BAR_TONE: Record<string, string> = {
  sage: "bg-sage",
  brass: "bg-brass",
  parchment: "bg-parchment",
  oxblood: "bg-oxblood",
};

export function Meter({
  meterKey,
  value,
  compact = false,
  proSe = false,
  bench = false,
}: {
  meterKey: MeterKey;
  value: number;
  compact?: boolean;
  proSe?: boolean;
  bench?: boolean;
}) {
  const meta = meterMeta(meterKey, proSe, bench);
  return (
    <div title={meta.hint}>
      <div className="flex items-baseline justify-between gap-2">
        <span className={compact ? "text-[11px] text-muted" : "text-xs text-parchment-dim"}>
          {compact ? meta.short : meta.label}
        </span>
        <span className="font-mono text-[11px] text-muted">{value}</span>
      </div>
      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-line-soft">
        <div
          className={`h-full rounded-full ${BAR_TONE[meta.tone]} transition-[width] duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function MeterGrid({
  meters,
  proSe = false,
  bench = false,
}: {
  meters: Meters;
  proSe?: boolean;
  bench?: boolean;
}) {
  const keys: MeterKey[] = ["clientTrust", "caseStrength", "ethics", "jury"];
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-3">
      {keys.map((key) => (
        <Meter
          key={key}
          meterKey={key}
          value={meters[key]}
          compact
          proSe={proSe}
          bench={bench}
        />
      ))}
    </div>
  );
}

export function DeltaChip({ label, value }: { label: string; value: number }) {
  const positive = value > 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
        positive
          ? "border-sage/40 bg-sage/10 text-sage"
          : "border-oxblood/40 bg-oxblood/10 text-oxblood"
      }`}
    >
      {positive ? "+" : ""}
      {value} {label}
    </span>
  );
}

export function SideDot({ side }: { side: "defense" | "prosecution" | "neutral" }) {
  const tone =
    side === "defense"
      ? "bg-sage"
      : side === "prosecution"
        ? "bg-oxblood"
        : "bg-brass";
  return <span className={`mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full ${tone}`} />;
}

export function Stamp({
  children,
  tone = "brass",
}: {
  children: React.ReactNode;
  tone?: "brass" | "oxblood" | "sage";
}) {
  const colour =
    tone === "oxblood"
      ? "border-oxblood/70 text-oxblood"
      : tone === "sage"
        ? "border-sage/70 text-sage"
        : "border-brass/70 text-brass";
  return (
    <div
      className={`stamp inline-block -rotate-3 rounded-sm border-2 px-5 py-2 font-serif text-2xl tracking-wide ${colour}`}
    >
      {children}
    </div>
  );
}

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex items-center justify-center rounded-sm border border-brass/50 font-serif text-brass ${
          small ? "h-7 w-7 text-sm" : "h-9 w-9 text-lg"
        }`}
      >
        §
      </div>
      <div>
        <div
          className={`font-serif tracking-[0.22em] text-parchment ${
            small ? "text-sm" : "text-base"
          }`}
        >
          COUNSEL
        </div>
        <div className="rule-label mt-0.5 text-[8px] text-muted">Attorney simulation</div>
      </div>
    </div>
  );
}
