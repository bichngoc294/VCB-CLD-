import { ChevronRight, CheckCircle2, AlertTriangle, XCircle, Circle } from "lucide-react";
import { Section } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import type { StatusLevel } from "../components/ui/StatusBadge";
import { lifecycleAssetCode, lifecycleStages, collateralProfile } from "../data/lifecycle";
import type { LifecycleStageStatus } from "../data/lifecycle";

const STATUS_META: Record<
  LifecycleStageStatus,
  { level: StatusLevel; icon: typeof CheckCircle2; ring: string }
> = {
  done: { level: "good", icon: CheckCircle2, ring: "var(--status-good)" },
  warning: { level: "warning", icon: AlertTriangle, ring: "var(--status-warning)" },
  overdue: { level: "critical", icon: XCircle, ring: "var(--status-critical)" },
  pending: { level: "neutral", icon: Circle, ring: "var(--baseline)" },
};

export function LifecycleTracker() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Collateral Lifecycle Tracker — Theo dõi vòng đời tài sản bảo đảm
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Minh hoạ: <span className="tabular font-medium">{lifecycleAssetCode}</span>
        </p>
      </div>

      <Section
        title="Timeline vòng đời TSBĐ"
        subtitle="Mỗi cột là một mốc quan trọng trong vòng đời tài sản. Màu đỏ = quá hạn / cần xử lý ngay."
      >
        <div className="flex items-stretch gap-1 overflow-x-auto pb-2">
          {lifecycleStages.map((stage, idx) => {
            const meta = STATUS_META[stage.status];
            const Icon = meta.icon;
            return (
              <div key={stage.key} className="flex items-stretch">
                <div
                  className="flex w-52 shrink-0 flex-col gap-3 rounded-xl border p-4"
                  style={{
                    borderColor: stage.status === "overdue" ? "var(--status-critical)" : "var(--border-hairline)",
                    background: stage.status === "overdue" ? "var(--status-critical-bg)" : "var(--surface-1)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 shrink-0" style={{ color: meta.ring }} />
                    <span className="tabular text-xs" style={{ color: "var(--text-muted)" }}>
                      {stage.date ?? "—"}
                    </span>
                  </div>
                  <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {stage.title}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {stage.details.map((d) => (
                      <div key={d.label} className="text-xs leading-snug">
                        <span style={{ color: "var(--text-muted)" }}>{d.label}: </span>
                        <span className="font-medium" style={{ color: "var(--text-secondary)" }}>
                          {d.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {idx < lifecycleStages.length - 1 && (
                  <div className="flex w-8 shrink-0 items-center justify-center">
                    <ChevronRight className="h-5 w-5 shrink-0" style={{ color: "var(--text-muted)" }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title="Hồ sơ chi tiết TSBĐ (Collateral Profile Page)"
        subtitle="Toàn bộ lịch sử, khoản vay liên kết, tài liệu pháp lý"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          <ProfileRow label="Mã TSBĐ" value={collateralProfile.code} mono />
          <ProfileRow label="Loại tài sản" value={collateralProfile.type} />
          <ProfileRow label="Địa chỉ" value={collateralProfile.address} />
          <ProfileRow label="Giá trị định giá lần đầu" value={collateralProfile.initialValue} mono />
          <ProfileRow label="Giá trị định giá gần nhất" value={collateralProfile.latestValue} mono />
          <ProfileRow
            label="Biến động giá trị"
            value={collateralProfile.change}
            valueColor="var(--status-critical)"
          />
          <ProfileRow label="Khoản vay liên kết" value={collateralProfile.linkedLoan} />
          <ProfileRow label="Dư nợ hiện tại" value={collateralProfile.currentDebt} mono />
          <ProfileRow
            label="TLĐBTD hiện tại"
            value={
              <span className="flex items-center gap-2">
                <span className="tabular font-medium">{collateralProfile.currentRatio}</span>
                <StatusBadge level="warning">{collateralProfile.ratioStatus}</StatusBadge>
              </span>
            }
          />
          <ProfileRow label="Chu kỳ định giá lại" value={collateralProfile.revalCycle} />
          <ProfileRow
            label="Trạng thái pháp lý"
            value={collateralProfile.legalStatus}
            valueColor="var(--status-good)"
          />
          <ProfileRow label="Cán bộ phụ trách" value={collateralProfile.officer} />
        </div>
      </Section>
    </div>
  );
}

function ProfileRow({
  label,
  value,
  mono = false,
  valueColor,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
  valueColor?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b py-2" style={{ borderColor: "var(--gridline)" }}>
      <span className="text-xs shrink-0" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
      <span
        className={`text-right text-sm font-medium ${mono ? "tabular" : ""}`}
        style={{ color: valueColor ?? "var(--text-primary)" }}
      >
        {value}
      </span>
    </div>
  );
}
