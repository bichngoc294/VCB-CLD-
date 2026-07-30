import { AlertOctagon, Clock, CheckCircle2, Download, ListChecks } from "lucide-react";
import { Card, Section } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import type { StatusLevel } from "../components/ui/StatusBadge";
import { TableWrap, Thead, Th, Tr, Td } from "../components/ui/Table";
import { alertSummary, priorityAssets, eventAlerts } from "../data/alerts";

const LEVEL_ICON: Record<StatusLevel, typeof AlertOctagon> = {
  critical: AlertOctagon,
  warning: Clock,
  good: CheckCircle2,
  serious: AlertOctagon,
  neutral: Clock,
};

const LEVEL_TEXT: Record<string, string> = {
  critical: "🔴",
  warning: "🟡",
  good: "🟢",
};

export function AlertCenter() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Alert Center — Trung tâm cảnh báo tự động
          </h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Cập nhật: 09/06/2026 08:30 · Tự động phân loại theo mức độ ưu tiên
          </p>
        </div>
        <button
          className="flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
          style={{ borderColor: "var(--border-hairline)", color: "var(--text-secondary)" }}
        >
          <Download className="h-4 w-4 shrink-0" />
          Xuất danh sách
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {alertSummary.map((a) => {
          const Icon = LEVEL_ICON[a.level];
          return (
            <Card key={a.label} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-base">{LEVEL_TEXT[a.level]}</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {a.label}
                  </span>
                </div>
                <Icon
                  className="h-5 w-5 shrink-0"
                  style={{
                    color:
                      a.level === "critical"
                        ? "var(--status-critical)"
                        : a.level === "warning"
                          ? "var(--status-warning)"
                          : "var(--status-good)",
                  }}
                />
              </div>
              <div className="tabular mt-3 text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {a.count}
              </div>
              <div className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                {a.sub}
              </div>
            </Card>
          );
        })}
      </div>

      <Section
        title="Danh sách TSBĐ cần xử lý"
        subtitle="Sắp xếp theo mức độ ưu tiên"
        actions={<ListChecks className="h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />}
      >
        <TableWrap>
          <Thead>
            <Th align="center">Mức</Th>
            <Th>Mã TSBĐ</Th>
            <Th>Khách hàng</Th>
            <Th>Nhóm TS</Th>
            <Th align="right">Giá trị</Th>
            <Th align="center">TLĐBTD</Th>
            <Th>Ngày ĐG cuối</Th>
            <Th>Trạng thái</Th>
          </Thead>
          <tbody>
            {priorityAssets.map((a) => (
              <Tr key={a.code}>
                <Td align="center">{LEVEL_TEXT[a.level]}</Td>
                <Td className="tabular font-medium">{a.code}</Td>
                <Td>{a.customer}</Td>
                <Td>{a.group}</Td>
                <Td align="right" className="tabular">
                  {a.value}
                </Td>
                <Td align="center" className="tabular">
                  {a.ratio}
                </Td>
                <Td className="tabular">{a.lastValuation}</Td>
                <Td>
                  <StatusBadge level={a.level}>{a.status}</StatusBadge>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
      </Section>

      <Section
        title="Cảnh báo theo sự kiện (Event-based Alerts)"
        subtitle="Hệ thống tự động phát cảnh báo khi dữ liệu thay đổi — không chỉ theo lịch cố định"
      >
        <div className="flex flex-col gap-3">
          {eventAlerts.map((e, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-lg border p-3.5 sm:flex-row sm:items-start sm:gap-4"
              style={{ borderColor: "var(--border-hairline)", background: "var(--surface-2)" }}
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-44">
                <span>{LEVEL_TEXT[e.level]}</span>
                <span className="tabular text-xs" style={{ color: "var(--text-muted)" }}>
                  {e.time}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="tabular text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                    {e.code}
                  </span>
                  <StatusBadge level={e.level}>{e.type}</StatusBadge>
                </div>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {e.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
