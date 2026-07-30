import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Section } from "../components/ui/Card";
import { StatCard } from "../components/ui/StatCard";
import { TableWrap, Thead, Th, Tr, Td } from "../components/ui/Table";
import { HeatCell, LegendDot } from "../components/ui/HeatCell";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useIsDark } from "../hooks/useIsDark";
import { chartColors } from "../theme/chartColors";
import {
  portfolioKpis,
  assetAllocation,
  heatmapRegions,
  heatmapRows,
  heatmapBand,
  topGapLoans,
  ltvSnapshot,
} from "../data/portfolio";

function ratioLevel(ratio: number): "good" | "warning" | "serious" | "critical" {
  if (ratio >= 118) return "good";
  if (ratio >= 100) return "warning";
  return "critical";
}

export function PortfolioOverview() {
  const isDark = useIsDark();
  const c = isDark ? chartColors.dark : chartColors.light;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Portfolio Overview — Tổng quan danh mục tài sản bảo đảm
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Cập nhật: 09/06/2026 · Nguồn dữ liệu duy nhất, chuẩn hoá cho toàn bộ danh mục TSBĐ
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioKpis.map((k) => (
          <StatCard
            key={k.label}
            label={k.label}
            value={k.value}
            trend={k.trend}
            trendDirection={k.trendDirection}
            alert={"alert" in k ? k.alert : false}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <Section
          title="Phân bổ danh mục theo 12 nhóm tài sản"
          subtitle="% giá trị TSBĐ theo nhóm"
          className="lg:col-span-3"
        >
          <div style={{ height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={assetAllocation} layout="vertical" margin={{ left: 8, right: 24, top: 4, bottom: 4 }}>
                <CartesianGrid horizontal={false} stroke={c.grid} />
                <XAxis
                  type="number"
                  unit="%"
                  tick={{ fontSize: 11, fill: c.axis }}
                  axisLine={{ stroke: c.grid }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="group"
                  width={110}
                  tick={{ fontSize: 12, fill: c.text }}
                  axisLine={{ stroke: c.grid }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)" }}
                  contentStyle={{
                    background: c.surface,
                    border: `1px solid ${c.grid}`,
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: c.text }}
                  formatter={(v) => [`${v}%`, "Tỷ trọng"]}
                />
                <Bar dataKey="share" radius={[0, 4, 4, 0]} maxBarSize={22}>
                  {assetAllocation.map((_, i) => (
                    <Cell key={i} fill={c.series1} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <Section title="LTV — Trụ cột 1 TT 14/2025/TT-NHNN" className="lg:col-span-2" subtitle="Danh mục khoản vay BĐS nhà ở">
          <div className="flex flex-col gap-3">
            <div>
              <div className="tabular text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {ltvSnapshot.value}
              </div>
              <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                {ltvSnapshot.label}
              </div>
            </div>
            <p
              className="rounded-lg border p-3 text-xs leading-relaxed"
              style={{ borderColor: "var(--border-hairline)", background: "var(--surface-2)", color: "var(--text-secondary)" }}
            >
              {ltvSnapshot.note}
            </p>
          </div>
        </Section>
      </div>

      <Section
        title="Heatmap TLĐBTD theo nhóm tài sản × khu vực địa lý"
        subtitle="Tỷ lệ đảm bảo tín dụng trung bình (%)"
        actions={
          <div className="hidden flex-wrap items-center gap-3 sm:flex">
            <LegendDot level="good" label="≥135% An toàn" />
            <LegendDot level="warning" label="118–134% Trung bình" />
            <LegendDot level="serious" label="100–117% Chú ý" />
            <LegendDot level="critical" label="<100% Coverage Gap" />
          </div>
        }
      >
        <TableWrap>
          <Thead>
            <Th>Nhóm tài sản</Th>
            {heatmapRegions.map((r) => (
              <Th key={r} align="center">
                {r}
              </Th>
            ))}
          </Thead>
          <tbody>
            {heatmapRows.map((row) => (
              <Tr key={row.group}>
                <Td className="font-medium">{row.group}</Td>
                {row.values.map((v, i) => (
                  <HeatCell key={i} value={`${v}%`} level={heatmapBand(v)} />
                ))}
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <div className="mt-3 flex flex-wrap items-center gap-3 sm:hidden">
          <LegendDot level="good" label="≥135%" />
          <LegendDot level="warning" label="118–134%" />
          <LegendDot level="serious" label="100–117%" />
          <LegendDot level="critical" label="<100%" />
        </div>
      </Section>

      <Section
        title="Top 10 khoản vay có Coverage Gap lớn nhất / TLĐBTD thấp nhất"
        subtitle="Rủi ro cao nhất trong danh mục — click để drill-down (minh hoạ)"
      >
        <TableWrap>
          <Thead>
            <Th align="center">#</Th>
            <Th>Mã khoản vay</Th>
            <Th>Khách hàng</Th>
            <Th>Nhóm TSBĐ</Th>
            <Th align="right">Dư nợ</Th>
            <Th align="right">Giá trị TSBĐ</Th>
            <Th align="center">TLĐBTD</Th>
          </Thead>
          <tbody>
            {topGapLoans.map((loan) => (
              <Tr key={loan.code}>
                <Td align="center" className="tabular" style={{ color: "var(--text-muted)" }}>
                  {loan.rank}
                </Td>
                <Td className="tabular font-medium">{loan.code}</Td>
                <Td>{loan.customer}</Td>
                <Td>{loan.group}</Td>
                <Td align="right" className="tabular">
                  {loan.debt}
                </Td>
                <Td align="right" className="tabular">
                  {loan.value}
                </Td>
                <Td align="center">
                  <StatusBadge level={ratioLevel(loan.ratio)}>{loan.ratio}%</StatusBadge>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
      </Section>
    </div>
  );
}
