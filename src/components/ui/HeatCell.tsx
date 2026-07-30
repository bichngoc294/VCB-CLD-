import type { StatusLevel } from "./StatusBadge";

const LEVEL_BG: Record<StatusLevel, string> = {
  good: "var(--status-good-bg)",
  warning: "var(--status-warning-bg)",
  serious: "var(--status-serious-bg)",
  critical: "var(--status-critical-bg)",
  neutral: "var(--surface-2)",
};

const LEVEL_FG: Record<StatusLevel, string> = {
  good: "var(--status-good)",
  warning: "#8a5a00",
  serious: "#9a3f1c",
  critical: "var(--status-critical)",
  neutral: "var(--text-secondary)",
};

export function HeatCell({ value, level }: { value: string; level: StatusLevel }) {
  return (
    <td
      className="tabular border-b px-3 py-2.5 text-center text-sm font-semibold whitespace-nowrap"
      style={{ background: LEVEL_BG[level], color: LEVEL_FG[level], borderColor: "var(--gridline)" }}
    >
      {value}
    </td>
  );
}

export function LegendDot({ level, label }: { level: StatusLevel; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
      <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ background: LEVEL_FG[level] }} />
      {label}
    </span>
  );
}
