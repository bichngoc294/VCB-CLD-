import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { Card, Section } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import { TableWrap, Thead, Th, Tr, Td } from "../components/ui/Table";
import { LegendDot } from "../components/ui/HeatCell";
import { useIsDark } from "../hooks/useIsDark";
import { chartColors } from "../theme/chartColors";
import {
  scatterData,
  scatterZone,
  trendLineData,
  assetTypeSummary,
  assetTypeBreakdown,
  regionBreakdown,
  regionTotal,
  worstBranches,
  riskMatrix,
  riskLevels,
  priorityRanking,
  actionMatrix,
} from "../data/riskAnalytics";

const SERIES_KEYS = ["series1", "series2", "series3", "series4", "series5"] as const;

export function RiskAnalytics() {
  const isDark = useIsDark();
  const c = isDark ? chartColors.dark : chartColors.light;

  const trendRows = trendLineData.periods.map((period, i) => {
    const row: Record<string, string | number> = { period };
    trendLineData.series.forEach((s) => {
      row[s.group] = s.values[i];
    });
    return row;
  });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          Phân tích rủi ro tổng hợp — Risk Analytics
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Phân tích rủi ro danh mục tài sản bảo đảm — 09/06/2026
        </p>
      </div>

      <Section
        title="Scatter Plot: Dư nợ vs. Giá trị TSBĐ"
        subtitle="Mỗi điểm = 1 khoản vay. Phát hiện outlier nhanh chóng."
        actions={
          <div className="hidden flex-wrap items-center gap-3 sm:flex">
            <LegendDot level="good" label="An toàn (TLĐBTD > 118%)" />
            <LegendDot level="warning" label="Cần theo dõi (100–118%)" />
            <LegendDot level="critical" label="Coverage Gap (< 100%)" />
          </div>
        }
      >
        <div style={{ height: 380 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 8, right: 24, bottom: 8, left: 8 }}>
              <CartesianGrid stroke={c.grid} />
              <XAxis
                type="number"
                dataKey="debt"
                name="Dư nợ"
                unit=" tỷ"
                tick={{ fontSize: 11, fill: c.axis }}
                axisLine={{ stroke: c.grid }}
                tickLine={false}
                label={{ value: "Dư nợ (tỷ đồng)", position: "insideBottom", offset: -4, fontSize: 11, fill: c.text }}
              />
              <YAxis
                type="number"
                dataKey="collateralValue"
                name="Giá trị TSBĐ"
                unit=" tỷ"
                tick={{ fontSize: 11, fill: c.axis }}
                axisLine={{ stroke: c.grid }}
                tickLine={false}
                label={{ value: "Giá trị TSBĐ (tỷ đồng)", angle: -90, position: "insideLeft", fontSize: 11, fill: c.text }}
              />
              <Tooltip
                cursor={{ strokeDasharray: "3 3", stroke: c.grid }}
                contentStyle={{ background: c.surface, border: `1px solid ${c.grid}`, borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: c.text }}
                formatter={(v, name) => [`${Number(v).toFixed(1)} tỷ`, name === "debt" ? "Dư nợ" : "Giá trị TSBĐ"]}
              />
              <Scatter data={scatterData} shape={(props: any) => <circle cx={props.cx} cy={props.cy} r={5} fill={props.fill} fillOpacity={0.8} />}>
                {scatterData.map((p, i) => (
                  <Cell key={i} fill={c[scatterZone(p)]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 sm:hidden">
          <LegendDot level="good" label="An toàn" />
          <LegendDot level="warning" label="Theo dõi" />
          <LegendDot level="critical" label="Coverage Gap" />
        </div>
      </Section>

      <Section
        title="Trend Line — Biến động chỉ số giá trị TSBĐ theo thời gian"
        subtitle="Gốc = 100 tại T3/2022 · Số liệu minh hoạ"
      >
        <div style={{ height: 340 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendRows} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
              <CartesianGrid stroke={c.grid} vertical={false} />
              <XAxis dataKey="period" tick={{ fontSize: 11, fill: c.axis }} axisLine={{ stroke: c.grid }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: c.axis }} axisLine={{ stroke: c.grid }} tickLine={false} width={40} />
              <Tooltip
                contentStyle={{ background: c.surface, border: `1px solid ${c.grid}`, borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: c.text }}
              />
              <Legend wrapperStyle={{ fontSize: 12, color: c.text }} />
              {trendLineData.series.map((s, i) => (
                <Line
                  key={s.group}
                  type="monotone"
                  dataKey={s.group}
                  stroke={c[SERIES_KEYS[i % SERIES_KEYS.length]]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Section>

      <Section title="① Phân tích danh mục theo loại tài sản" subtitle="Tổng quan cấu trúc danh mục TSBĐ">
        <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <SummaryTile label="Tổng tài sản đang quản lý" value={assetTypeSummary.totalAssets} />
          <SummaryTile label="Phủ đầy đủ" value={assetTypeSummary.totalGroups} />
          <SummaryTile label="Tổng giá trị danh mục" value={assetTypeSummary.totalValue} />
          <SummaryTile label="Tỷ lệ đồng bộ STP" value={assetTypeSummary.stpRate} />
        </div>
        <TableWrap>
          <Thead>
            <Th>Nhóm TSBĐ</Th>
            <Th>Phân loại rủi ro</Th>
            <Th align="right">Số lượng</Th>
            <Th align="right">Tỷ lệ</Th>
            <Th align="right">Giá trị (tỷ)</Th>
            <Th align="right">Thị phần</Th>
          </Thead>
          <tbody>
            {assetTypeBreakdown.map((row) => (
              <Tr key={row.group}>
                <Td className="font-medium">
                  {row.icon} {row.group}
                </Td>
                <Td style={{ color: "var(--text-secondary)" }}>{row.category}</Td>
                <Td align="right" className="tabular">
                  {row.count}
                </Td>
                <Td align="right" className="tabular">
                  {row.countPct}
                </Td>
                <Td align="right" className="tabular">
                  {row.value}
                </Td>
                <Td align="right" className="tabular">
                  {row.valuePct}
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Số liệu minh hoạ. Real Estate chiếm 59,1% giá trị danh mục — nhóm có ảnh hưởng lớn nhất đến rủi ro tổng thể.
        </p>
      </Section>

      <Section title="② Phân tích theo khu vực địa lý" subtitle="Tổng dư nợ vs. giá trị TSBĐ theo miền (tỷ VNĐ)">
        <TableWrap>
          <Thead>
            <Th>Khu vực</Th>
            <Th>Chi nhánh</Th>
            <Th align="right">Số TS</Th>
            <Th align="right">Dư nợ (tỷ)</Th>
            <Th align="right">Giá trị TS (tỷ)</Th>
            <Th align="right">TLĐBTD TB</Th>
            <Th>Đánh giá</Th>
          </Thead>
          <tbody>
            {regionBreakdown.map((row) => (
              <Tr key={row.region}>
                <Td className="font-medium">
                  {row.icon} {row.region}
                </Td>
                <Td style={{ color: "var(--text-secondary)" }}>{row.branches}</Td>
                <Td align="right" className="tabular">
                  {row.assetCount}
                </Td>
                <Td align="right" className="tabular">
                  {row.debt}
                </Td>
                <Td align="right" className="tabular">
                  {row.value}
                </Td>
                <Td align="right" className="tabular">
                  {row.avgRatio}
                </Td>
                <Td>
                  <StatusBadge level={row.rating}>
                    {row.rating === "good" ? "An toàn" : row.rating === "warning" ? "Trung bình" : "Chú ý"}
                  </StatusBadge>
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-semibold" style={{ color: "var(--text-primary)" }}>
                TỔNG CỘNG
              </Td>
              <Td className="tabular font-semibold">{regionTotal.branches}</Td>
              <Td align="right" className="tabular font-semibold">
                {regionTotal.assetCount}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {regionTotal.debt}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {regionTotal.value}
              </Td>
              <Td align="right" className="tabular font-semibold">
                {regionTotal.avgRatio}
              </Td>
              <Td>
                <StatusBadge level="warning">Trung bình</StatusBadge>
              </Td>
            </Tr>
          </tbody>
        </TableWrap>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          Top 5 chi nhánh có TLĐBTD thấp nhất — cần giám sát ưu tiên
        </h3>
        <TableWrap>
          <Thead>
            <Th align="center">Hạng</Th>
            <Th>Chi nhánh</Th>
            <Th align="right">TLĐBTD TB</Th>
            <Th align="right">Số TS &lt; 118%</Th>
            <Th>Hành động đề xuất</Th>
          </Thead>
          <tbody>
            {worstBranches.map((b) => (
              <Tr key={b.rank}>
                <Td align="center" className="tabular font-semibold">
                  #{b.rank}
                </Td>
                <Td className="font-medium">{b.branch}</Td>
                <Td align="right" className="tabular">
                  {b.ratio}
                </Td>
                <Td align="right" className="tabular">
                  {b.count}
                </Td>
                <Td style={{ color: "var(--text-secondary)" }}>{b.action}</Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
      </Section>

      <Section title="③ Phân tích theo mức độ rủi ro" subtitle="Ma trận 2 chiều: Nhóm TSBĐ × Nhóm nợ (số lượng TSBĐ)">
        <TableWrap>
          <Thead>
            <Th>Nhóm TSBĐ \ Nhóm nợ</Th>
            {riskMatrix.columns.map((col) => (
              <Th key={col} align="right">
                {col}
              </Th>
            ))}
            <Th align="right">Tổng</Th>
          </Thead>
          <tbody>
            {riskMatrix.rows.map((row) => (
              <Tr key={row.group}>
                <Td className="font-medium">
                  {row.icon} {row.group}
                </Td>
                {row.values.map((v, i) => (
                  <Td key={i} align="right" className="tabular">
                    {v}
                  </Td>
                ))}
                <Td align="right" className="tabular font-semibold">
                  {row.total}
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="font-semibold" style={{ color: "var(--text-primary)" }}>
                TỔNG CỘNG
              </Td>
              {riskMatrix.totals.map((v, i) => (
                <Td key={i} align="right" className="tabular font-semibold">
                  {v}
                </Td>
              ))}
              <Td align="right" className="tabular font-semibold">
                {riskMatrix.grandTotal}
              </Td>
            </Tr>
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--status-critical)" }}>
          32 TSBĐ thuộc Nhóm 4–5 cần ưu tiên xử lý ngay. 15/32 là Hàng hóa & Bảo lãnh — tỷ lệ cao bất thường, cần
          điều tra nguyên nhân.
        </p>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          Phân loại TSBĐ theo 3 mức độ rủi ro — hiện trạng & xu hướng
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {riskLevels.map((r) => (
            <Card key={r.label} className="p-4">
              <StatusBadge level={r.level}>{r.label}</StatusBadge>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {r.criteria}
              </p>
              <div className="tabular mt-3 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                {r.count.toLocaleString("vi-VN")}{" "}
                <span className="text-sm font-normal" style={{ color: "var(--text-muted)" }}>
                  ({r.pct})
                </span>
              </div>
              <div
                className="mt-1 text-xs"
                style={{ color: r.trend.includes("cải thiện") ? "var(--status-good)" : "var(--status-critical)" }}
              >
                {r.trend}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="④ Danh sách ưu tiên xử lý — TSBĐ cần hành động ngay" subtitle="Scoring tổng hợp — Top 10 TSBĐ cần chú ý nhất">
        <TableWrap>
          <Thead>
            <Th align="center">Ưu tiên</Th>
            <Th>Mã TSBĐ</Th>
            <Th>Nhóm TS</Th>
            <Th>Chi nhánh</Th>
            <Th align="right">TLĐBTD</Th>
            <Th>Nhóm nợ</Th>
            <Th>Lý do cờ đỏ</Th>
            <Th>Hành động</Th>
          </Thead>
          <tbody>
            {priorityRanking.map((row) => (
              <Tr key={row.code}>
                <Td align="center">
                  <StatusBadge level={row.level}>{row.rank}</StatusBadge>
                </Td>
                <Td className="tabular font-medium">{row.code}</Td>
                <Td>{row.group}</Td>
                <Td>{row.branch}</Td>
                <Td align="right" className="tabular">
                  {row.ratio}
                </Td>
                <Td>{row.debtGroup}</Td>
                <Td className="whitespace-normal" style={{ color: "var(--text-secondary)", minWidth: 220 }}>
                  {row.reason}
                </Td>
                <Td className="whitespace-normal" style={{ minWidth: 180 }}>
                  {row.action}
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          Score ưu tiên = f(TLĐBTD, Coverage Gap, Nhóm nợ, Ngày quá hạn định giá, Loại sự kiện sắp đến). Danh sách tự
          động re-rank khi dữ liệu STP cập nhật.
        </p>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
          Ma trận hành động theo mức rủi ro × loại TSBĐ
        </h3>
        <TableWrap>
          <Thead>
            <Th>Mức độ rủi ro</Th>
            {actionMatrix.columns.map((col) => (
              <Th key={col}>{col}</Th>
            ))}
          </Thead>
          <tbody>
            {actionMatrix.rows.map((row) => (
              <Tr key={row.label}>
                <Td>
                  <StatusBadge level={row.level}>{row.label}</StatusBadge>
                </Td>
                {row.actions.map((a, i) => (
                  <Td key={i} className="whitespace-normal" style={{ color: "var(--text-secondary)", minWidth: 180 }}>
                    {a}
                  </Td>
                ))}
              </Tr>
            ))}
          </tbody>
        </TableWrap>
      </Section>
    </div>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-3" style={{ borderColor: "var(--border-hairline)", background: "var(--surface-2)" }}>
      <div className="tabular text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
        {value}
      </div>
      <div className="mt-0.5 text-xs" style={{ color: "var(--text-secondary)" }}>
        {label}
      </div>
    </div>
  );
}
