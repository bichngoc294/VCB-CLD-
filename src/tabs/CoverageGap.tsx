import { Info } from "lucide-react";
import { Section } from "../components/ui/Card";
import { StatCard } from "../components/ui/StatCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import type { StatusLevel } from "../components/ui/StatusBadge";
import { TableWrap, Thead, Th, Tr, Td } from "../components/ui/Table";
import { HeatCell } from "../components/ui/HeatCell";
import {
  coverageKpis,
  legalNote,
  bandDistribution,
  groupRatioComparison,
  groupRatioTotal,
  valueIndexTrend,
  ratioTimeSeries,
  anomalyAlerts,
  thresholdConfig,
  drilldownHistory,
  drilldownInfo,
} from "../data/coverage";

const BAND_LEVEL: Record<string, StatusLevel> = {
  good: "good",
  good2: "good",
  warning: "warning",
  serious: "serious",
  critical: "critical",
  critical2: "critical",
  gap: "critical",
};

function indexLevel(v: number): StatusLevel {
  if (v < 90) return "critical";
  if (v < 100) return "warning";
  return "good";
}

export function CoverageGap() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Giám sát biến động giá trị TSBĐ, Coverage Gap &amp; TLĐBTD
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Module M4 · Cập nhật: 17/06/2026 · KPI tự động cập nhật theo luồng STP hàng ngày
        </p>
      </div>

      <Section title="① KPI tổng quan — TLĐBTD & Coverage Gap toàn danh mục">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {coverageKpis.map((k) => (
            <StatCard key={k.label} label={k.label} value={k.value} alert={"alert" in k ? k.alert : false} />
          ))}
        </div>
        <div
          className="mt-4 flex items-start gap-2 rounded-lg border p-3 text-xs leading-relaxed"
          style={{ borderColor: "var(--border-hairline)", background: "var(--surface-2)", color: "var(--text-secondary)" }}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} />
          <span>
            <strong style={{ color: "var(--text-primary)" }}>Lưu ý pháp lý — LTV theo TT 14/2025/TT-NHNN: </strong>
            {legalNote}
          </span>
        </div>
      </Section>

      <Section
        title="② Phân phối TLĐBTD toàn danh mục theo dải ngưỡng"
        subtitle="2A. Số lượng & dư nợ theo dải TLĐBTD (tỷ VNĐ)"
      >
        <TableWrap>
          <Thead>
            <Th>Dải TLĐBTD</Th>
            <Th>Đánh giá</Th>
            <Th align="right">Số TSBĐ</Th>
            <Th align="right">% danh mục</Th>
            <Th align="right">Dư nợ (tỷ)</Th>
            <Th align="right">Giá trị TS (tỷ)</Th>
            <Th>Hành động</Th>
          </Thead>
          <tbody>
            {bandDistribution.map((row) => (
              <Tr key={row.band}>
                <Td className="tabular font-medium">{row.band}</Td>
                <Td>
                  <StatusBadge level={BAND_LEVEL[row.rating]}>Dải {row.band}</StatusBadge>
                </Td>
                <Td align="right" className="tabular">
                  {row.count}
                </Td>
                <Td align="right" className="tabular">
                  {row.pct}
                </Td>
                <Td align="right" className="tabular">
                  {row.debt}
                </Td>
                <Td align="right" className="tabular">
                  {row.value}
                </Td>
                <Td style={{ color: "var(--text-secondary)" }}>{row.action}</Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--status-critical)" }}>
          16 TSBĐ có Coverage Gap dương (TLĐBTD &lt; 100%) — cần xử lý khẩn cấp. Nguyên nhân chính: giá trị tài sản
          giảm mạnh chưa cập nhật hoặc dư nợ tăng do lãi phạt.
        </p>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          2B. Phân phối theo nhóm TSBĐ — TLĐBTD trung bình & tối thiểu
        </h3>
        <TableWrap>
          <Thead>
            <Th>Nhóm TSBĐ</Th>
            <Th align="right">TB (%)</Th>
            <Th align="right">Min (%)</Th>
            <Th align="right">Max (%)</Th>
            <Th align="center">Ngưỡng tối đa</Th>
            <Th>Trạng thái</Th>
          </Thead>
          <tbody>
            {groupRatioComparison.map((row) => (
              <Tr key={row.group}>
                <Td className="font-medium">
                  {row.icon} {row.group}
                </Td>
                <Td align="right" className="tabular">
                  {row.avg}
                </Td>
                <Td align="right" className="tabular">
                  {row.min}
                </Td>
                <Td align="right" className="tabular">
                  {row.max}
                </Td>
                <Td align="center" className="tabular">
                  {row.threshold}
                </Td>
                <Td>
                  <StatusBadge level={row.statusLevel}>{row.status}</StatusBadge>
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-semibold" style={{ color: "var(--text-primary)" }}>
                📊 {groupRatioTotal.group}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {groupRatioTotal.avg}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {groupRatioTotal.min}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {groupRatioTotal.max}
              </Td>
              <Td align="center">—</Td>
              <Td>
                <StatusBadge level="serious">Cần theo dõi</StatusBadge>
              </Td>
            </Tr>
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Stock và Machinery/Vehicle có TLĐBTD trung bình dưới ngưỡng tối thiểu nội bộ — phản ánh tình trạng khấu hao
          và biến động thị trường chưa được cập nhật kịp thời qua STP.
        </p>
      </Section>

      <Section
        title="③ Biến động giá trị TSBĐ theo thời gian — 12 tháng gần nhất"
        subtitle="3A. Chỉ số giá trị danh mục theo nhóm TSBĐ (gốc = 100 tại T6/2025)"
      >
        <TableWrap>
          <Thead>
            <Th>Nhóm TSBĐ</Th>
            {valueIndexTrend.months.map((m) => (
              <Th key={m} align="center">
                {m}
              </Th>
            ))}
            <Th>Xu hướng 12T</Th>
          </Thead>
          <tbody>
            {valueIndexTrend.series.map((s) => (
              <Tr key={s.group}>
                <Td className="font-medium">
                  {s.icon} {s.group}
                </Td>
                {s.values.map((v, i) => (
                  <HeatCell key={i} value={String(v)} level={indexLevel(v)} />
                ))}
                <Td
                  style={{
                    color:
                      s.direction === "up"
                        ? "var(--status-good)"
                        : s.direction === "down"
                          ? "var(--status-critical)"
                          : "var(--text-muted)",
                  }}
                >
                  {s.trendLabel}
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-semibold" style={{ color: "var(--text-primary)" }}>
                📊 DANH MỤC TB
              </Td>
              {valueIndexTrend.portfolioAvg.map((v, i) => (
                <Td key={i} align="center" className="tabular font-semibold">
                  {v}
                </Td>
              ))}
              <Td style={{ color: "var(--text-muted)" }}>Ổn định</Td>
            </Tr>
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Chỉ số &lt; 90 (ô cam/đỏ) cần review định giá lại ngay. Stock và Machinery giảm &gt; 15% — TLĐBTD các TSBĐ
          thuộc nhóm này tự động giảm theo.
        </p>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          3B. Biến động TLĐBTD theo thời gian — theo nhóm rủi ro
        </h3>
        <TableWrap>
          <Thead>
            <Th>Nhóm rủi ro TSBĐ</Th>
            {ratioTimeSeries.months.map((m) => (
              <Th key={m} align="right">
                {m}
              </Th>
            ))}
            <Th align="right">Δ vs. T6/25</Th>
          </Thead>
          <tbody>
            {ratioTimeSeries.series.map((s) => (
              <Tr key={s.group}>
                <Td className="font-medium">
                  {s.icon} {s.group}
                </Td>
                {s.values.map((v, i) => (
                  <Td key={i} align="right" className="tabular">
                    {v.toFixed(1).replace(".", ",")}%
                  </Td>
                ))}
                <Td align="right" className="tabular font-medium" style={{ color: "var(--status-good)" }}>
                  ▲ {s.delta}
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-semibold" style={{ color: "var(--text-primary)" }}>
                📊 {ratioTimeSeries.total.group}
              </Td>
              {ratioTimeSeries.total.values.map((v, i) => (
                <Td key={i} align="right" className="tabular font-semibold">
                  {v.toFixed(1).replace(".", ",")}%
                </Td>
              ))}
              <Td align="right" className="tabular font-semibold" style={{ color: "var(--status-critical)" }}>
                ▲ {ratioTimeSeries.total.delta}
              </Td>
            </Tr>
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          TLĐBTD danh mục tổng thể tăng {ratioTimeSeries.total.delta} trong 12 tháng — xu hướng đáng chú ý (Coverage
          Gap tiềm ẩn tăng). Nhóm Hao mòn tăng nhanh nhất phản ánh khấu hao tài sản chưa được định giá lại.
        </p>
      </Section>

      <Section
        title="④ Cảnh báo biến động bất thường"
        subtitle="Top TSBĐ có TLĐBTD giảm mạnh nhất trong 30 ngày qua"
      >
        <TableWrap>
          <Thead>
            <Th>Mã TSBĐ</Th>
            <Th>Nhóm / Chi nhánh</Th>
            <Th>Nguyên nhân biến động</Th>
            <Th align="right">TLĐBTD T-30</Th>
            <Th align="right">Hôm nay</Th>
            <Th align="right">Thay đổi</Th>
            <Th>Hành động khuyến nghị</Th>
          </Thead>
          <tbody>
            {anomalyAlerts.map((row) => (
              <Tr key={row.code}>
                <Td className="tabular font-medium">{row.code}</Td>
                <Td>{row.groupBranch}</Td>
                <Td className="whitespace-normal" style={{ color: "var(--text-secondary)", minWidth: 220 }}>
                  {row.cause}
                </Td>
                <Td align="right" className="tabular">
                  {row.before}
                </Td>
                <Td align="right" className="tabular">
                  {row.after}
                </Td>
                <Td align="right">
                  <StatusBadge level={row.level}>{row.delta}</StatusBadge>
                </Td>
                <Td className="whitespace-normal" style={{ minWidth: 200 }}>
                  {row.action}
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Dashboard tự động so sánh TLĐBTD hiện tại với TLĐBTD T-30 sau mỗi lần STP cập nhật. Khi Δ TLĐBTD &lt; -10%,
          hệ thống tự tạo cảnh báo Coverage Gap và đẩy vào Alert Center.
        </p>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          4B. Hệ thống ngưỡng cảnh báo — cấu hình theo nhóm TSBĐ
        </h3>
        <TableWrap>
          <Thead>
            <Th>Nhóm TSBĐ</Th>
            <Th align="center">🟢 Xanh</Th>
            <Th align="center">🟡 Vàng</Th>
            <Th align="center">🟠 Cam</Th>
            <Th align="center">🔴 Đỏ</Th>
            <Th>Nguồn quy định</Th>
          </Thead>
          <tbody>
            {thresholdConfig.map((row) => (
              <Tr key={row.group}>
                <Td className="font-medium">
                  {row.icon} {row.group}
                </Td>
                <Td align="center" className="tabular">
                  {row.green}
                </Td>
                <Td align="center" className="tabular">
                  {row.yellow}
                </Td>
                <Td align="center" className="tabular">
                  {row.orange}
                </Td>
                <Td align="center" className="tabular">
                  {row.red}
                </Td>
                <Td style={{ color: "var(--text-secondary)" }}>{row.source}</Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Ngưỡng có thể cấu hình linh hoạt theo từng sản phẩm tín dụng trong module Admin. Thay đổi ngưỡng tự động
          re-calculate trạng thái cho toàn danh mục.
        </p>
      </Section>

      <Section
        title="⑤ Drill-down mẫu — Hồ sơ TLĐBTD & Coverage Gap chi tiết một TSBĐ"
        subtitle="Khi người dùng click vào bất kỳ TSBĐ nào trong các bảng trên"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <InfoField label="Mã TSBĐ" value={drilldownInfo.code} mono />
              <InfoField label="Nhóm TSBĐ" value={drilldownInfo.group} />
              <InfoField label="Chi nhánh" value={drilldownInfo.branch} />
              <InfoField label="Khách hàng" value={drilldownInfo.customer} />
              <InfoField label="Dư nợ hiện tại" value={drilldownInfo.debt} mono />
              <InfoField label="Ngưỡng TLĐBTD tối thiểu" value={drilldownInfo.minThreshold} mono />
              <InfoField label="RM phụ trách" value={drilldownInfo.officer} />
            </div>
            <div className="mt-3">
              <StatusBadge level="critical">{drilldownInfo.status}</StatusBadge>
            </div>
            <div
              className="mt-4 rounded-lg border p-3 text-xs leading-relaxed"
              style={{ borderColor: "var(--status-critical)", background: "var(--status-critical-bg)", color: "var(--text-primary)" }}
            >
              → Yêu cầu hành động: {drilldownInfo.action}
            </div>
          </div>
          <div className="lg:col-span-3">
            <TableWrap>
              <Thead>
                <Th>Mốc định giá</Th>
                <Th align="right">Giá trị TS (tỷ)</Th>
                <Th align="center">TLĐBTD tại mốc</Th>
              </Thead>
              <tbody>
                {drilldownHistory.map((h) => (
                  <Tr key={h.milestone}>
                    <Td>{h.milestone}</Td>
                    <Td align="right" className="tabular">
                      {h.value}
                    </Td>
                    <Td align="center">
                      <StatusBadge level={h.level}>{h.ratio}</StatusBadge>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </TableWrap>
          </div>
        </div>
        <p className="mt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          Drill-down tự động so sánh Giá trị TS với Dư nợ theo thời gian, tô màu ngưỡng, và tính số tiền cần bổ
          sung/thu hẹp để về ngưỡng an toàn.
        </p>
      </Section>
    </div>
  );
}

function InfoField({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-0.5 border-b py-1.5" style={{ borderColor: "var(--gridline)" }}>
      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
      <span className={`font-medium ${mono ? "tabular" : ""}`} style={{ color: "var(--text-primary)" }}>
        {value}
      </span>
    </div>
  );
}
