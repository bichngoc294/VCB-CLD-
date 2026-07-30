import type { ReactNode } from "react";

export type StatusLevel = "good" | "warning" | "serious" | "critical" | "neutral";

const LEVEL_STYLES: Record<StatusLevel, { bg: string; fg: string; dot: string }> = {
  good: { bg: "var(--status-good-bg)", fg: "var(--status-good)", dot: "var(--status-good)" },
  warning: { bg: "var(--status-warning-bg)", fg: "#8a5a00", dot: "var(--status-warning)" },
  serious: { bg: "var(--status-serious-bg)", fg: "#9a3f1c", dot: "var(--status-serious)" },
  critical: { bg: "var(--status-critical-bg)", fg: "var(--status-critical)", dot: "var(--status-critical)" },
  neutral: { bg: "var(--surface-2)", fg: "var(--text-secondary)", dot: "var(--text-muted)" },
};

export function StatusBadge({
  level,
  children,
  icon,
}: {
  level: StatusLevel;
  children: ReactNode;
  icon?: ReactNode;
}) {
  const s = LEVEL_STYLES[level];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap"
      style={{ background: s.bg, color: s.fg }}
    >
      {icon ?? <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: s.dot }} />}
      {children}
    </span>
  );
}
