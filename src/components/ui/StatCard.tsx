import type { ReactNode } from "react";
import { ArrowUp, ArrowDown, Minus, AlertTriangle } from "lucide-react";
import { Card } from "./Card";

export function StatCard({
  label,
  value,
  trend,
  trendDirection = "flat",
  alert = false,
  icon,
}: {
  label: string;
  value: string;
  trend?: string;
  trendDirection?: "up" | "down" | "flat";
  alert?: boolean;
  icon?: ReactNode;
}) {
  const TrendIcon = trendDirection === "up" ? ArrowUp : trendDirection === "down" ? ArrowDown : Minus;
  const trendColor = alert
    ? "var(--status-critical)"
    : trendDirection === "up"
      ? "var(--status-good)"
      : trendDirection === "down"
        ? "var(--status-critical)"
        : "var(--text-muted)";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
          {label}
        </span>
        {alert ? (
          <AlertTriangle className="h-4 w-4 shrink-0" style={{ color: "var(--status-critical)" }} />
        ) : (
          icon
        )}
      </div>
      <div className="tabular mt-2 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
        {value}
      </div>
      {trend && (
        <div className="mt-1.5 flex items-center gap-1 text-xs" style={{ color: trendColor }}>
          <TrendIcon className="h-3 w-3 shrink-0" />
          <span>{trend}</span>
        </div>
      )}
    </Card>
  );
}
