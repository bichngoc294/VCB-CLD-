export interface ScatterPoint {
  debt: number;
  collateralValue: number;
}

// Synthesized from the appendix density-grid (debt bucket x collateral-value bucket counts),
// expanded into representative points so the chart reads as a true scatter.
const buckets: { debtRange: [number, number]; valueRange: [number, number]; count: number }[] = [
  { debtRange: [0, 2], valueRange: [0, 2], count: 5 },
  { debtRange: [0, 2], valueRange: [2, 4], count: 3 },
  { debtRange: [0, 2], valueRange: [4, 6], count: 1 },
  { debtRange: [2, 4], valueRange: [2, 4], count: 4 },
  { debtRange: [2, 4], valueRange: [4, 6], count: 3 },
  { debtRange: [2, 4], valueRange: [6, 8], count: 2 },
  { debtRange: [4, 6], valueRange: [4, 6], count: 3 },
  { debtRange: [4, 6], valueRange: [6, 8], count: 4 },
  { debtRange: [4, 6], valueRange: [8, 10], count: 2 },
  { debtRange: [6, 8], valueRange: [6, 8], count: 2 },
  { debtRange: [6, 8], valueRange: [8, 10], count: 4 },
  { debtRange: [6, 8], valueRange: [10, 12], count: 3 },
  { debtRange: [8, 10], valueRange: [8, 10], count: 1 },
  { debtRange: [8, 10], valueRange: [10, 12], count: 3 },
  { debtRange: [8, 10], valueRange: [12, 14], count: 5 },
  { debtRange: [10, 12], valueRange: [10, 12], count: 1 },
  { debtRange: [10, 12], valueRange: [12, 14], count: 2 },
  { debtRange: [10, 12], valueRange: [14, 16], count: 4 },
  { debtRange: [12, 14], valueRange: [12, 14], count: 1 },
  { debtRange: [12, 14], valueRange: [14, 16], count: 3 },
  { debtRange: [12, 14], valueRange: [16, 18], count: 5 },
  { debtRange: [14, 16], valueRange: [14, 16], count: 1 },
  { debtRange: [14, 16], valueRange: [16, 18], count: 2 },
  { debtRange: [14, 16], valueRange: [18, 20], count: 4 },
  { debtRange: [16, 18], valueRange: [16, 18], count: 1 },
  { debtRange: [16, 18], valueRange: [18, 20], count: 3 },
  { debtRange: [16, 18], valueRange: [20, 25], count: 3 },
  { debtRange: [18, 20], valueRange: [18, 20], count: 1 },
  { debtRange: [18, 20], valueRange: [20, 25], count: 4 },
  { debtRange: [20, 25], valueRange: [20, 25], count: 3 },
  { debtRange: [20, 25], valueRange: [25, 30], count: 6 },
  { debtRange: [16, 18], valueRange: [12, 14], count: 3 },
  { debtRange: [18, 20], valueRange: [14, 16], count: 2 },
  { debtRange: [20, 25], valueRange: [16, 18], count: 2 },
  { debtRange: [12, 14], valueRange: [8, 10], count: 2 },
  { debtRange: [10, 12], valueRange: [6, 8], count: 1 },
  { debtRange: [8, 10], valueRange: [4, 6], count: 1 },
];

function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export const scatterData: ScatterPoint[] = buckets.flatMap((b, bi) =>
  Array.from({ length: b.count }, (_, i) => {
    const r1 = seeded(bi * 97 + i * 13.1);
    const r2 = seeded(bi * 61 + i * 7.7 + 3.3);
    const debt = b.debtRange[0] + r1 * (b.debtRange[1] - b.debtRange[0]);
    const collateralValue = b.valueRange[0] + r2 * (b.valueRange[1] - b.valueRange[0]);
    return { debt: Number(debt.toFixed(2)), collateralValue: Number(collateralValue.toFixed(2)) };
  })
);

export function scatterZone(p: ScatterPoint): "good" | "warning" | "critical" {
  const ratio = p.collateralValue === 0 ? 0 : (p.collateralValue / p.debt) * 100;
  if (ratio < 100) return "critical";
  if (ratio <= 118) return "warning";
  return "good";
}

export const trendLineData = {
  periods: ["T3/22", "T9/22", "T3/23", "T9/23", "T3/24", "T9/24", "T3/25", "T6/25(ước)"],
  series: [
    { group: "Bất động sản", values: [100, 104, 108, 105, 101, 97, 92, 90] },
    { group: "Cổ phiếu", values: [100, 112, 98, 88, 105, 97, 82, 79] },
    { group: "Vàng", values: [100, 108, 115, 120, 128, 135, 142, 148] },
    { group: "Máy móc", values: [100, 94, 88, 83, 78, 74, 70, 68] },
    { group: "Hàng hóa", values: [100, 95, 102, 108, 98, 91, 85, 87] },
  ],
};

export const assetTypeSummary = {
  totalAssets: "2.847 TSBĐ",
  totalGroups: "12 Nhóm TS",
  totalValue: "VNĐ 48.230 tỷ",
  stpRate: "89,4%",
};

export interface AssetTypeRow {
  group: string;
  icon: string;
  category: string;
  count: number;
  countPct: string;
  value: string;
  valuePct: string;
}

export const assetTypeBreakdown: AssetTypeRow[] = [
  { group: "Real Estate", icon: "🏠", category: "Bất động sản", count: 1240, countPct: "43,6%", value: "28.500", valuePct: "59,1%" },
  { group: "Owner Rights", icon: "🔑", category: "Bất động sản", count: 215, countPct: "7,6%", value: "4.320", valuePct: "9,0%" },
  { group: "Bond", icon: "📜", category: "Tài chính", count: 142, countPct: "5,0%", value: "6.800", valuePct: "14,1%" },
  { group: "Deposit", icon: "💰", category: "Tài chính", count: 318, countPct: "11,2%", value: "3.100", valuePct: "6,4%" },
  { group: "Gold", icon: "🪙", category: "Tài chính", count: 87, countPct: "3,1%", value: "940", valuePct: "2,0%" },
  { group: "Stock", icon: "📈", category: "Tài chính", count: 203, countPct: "7,1%", value: "1.850", valuePct: "3,8%" },
  { group: "Machinery", icon: "⚙️", category: "Hao mòn", count: 156, countPct: "5,5%", value: "1.320", valuePct: "2,7%" },
  { group: "Vehicle", icon: "🚗", category: "Hao mòn", count: 198, countPct: "7,0%", value: "680", valuePct: "1,4%" },
  { group: "Vessel", icon: "🚢", category: "Hao mòn", count: 42, countPct: "1,5%", value: "320", valuePct: "0,7%" },
  { group: "Aircraft", icon: "✈️", category: "Hao mòn", count: 8, countPct: "0,3%", value: "280", valuePct: "0,6%" },
  { group: "Commodity", icon: "📦", category: "Hàng hóa/BL", count: 134, countPct: "4,7%", value: "120", valuePct: "0,2%" },
  { group: "Guarantee", icon: "🤝", category: "Hàng hóa/BL", count: 104, countPct: "3,7%", value: "0", valuePct: "0,0%" },
];

export interface RegionRow {
  region: string;
  icon: string;
  branches: string;
  assetCount: number;
  debt: string;
  value: string;
  avgRatio: string;
  rating: "good" | "warning" | "serious";
}

export const regionBreakdown: RegionRow[] = [
  { region: "Miền Bắc", icon: "🌏", branches: "42 chi nhánh", assetCount: 980, debt: "16.200", value: "19.400", avgRatio: "83,5%", rating: "warning" },
  { region: "Miền Trung", icon: "🌤", branches: "28 chi nhánh", assetCount: 420, debt: "5.800", value: "7.100", avgRatio: "81,7%", rating: "good" },
  { region: "Miền Nam", icon: "🌞", branches: "38 chi nhánh", assetCount: 1250, debt: "24.300", value: "29.800", avgRatio: "81,5%", rating: "good" },
  { region: "Hội sở", icon: "🏦", branches: "1 đơn vị", assetCount: 197, debt: "5.400", value: "6.100", avgRatio: "88,5%", rating: "serious" },
];

export const regionTotal = { branches: "109 đơn vị", assetCount: 2847, debt: "51.700", value: "62.400", avgRatio: "82,9%" };

export const worstBranches = [
  { rank: 1, branch: "CN Hà Nội – Hoàn Kiếm", ratio: "91,2%", count: "34 TS", action: "Review ngay — họp Ban tín dụng" },
  { rank: 2, branch: "CN TP.HCM – Quận 1", ratio: "89,7%", count: "28 TS", action: "Yêu cầu định giá lại trong T7/2026" },
  { rank: 3, branch: "CN Đà Nẵng", ratio: "87,3%", count: "19 TS", action: "Lập danh sách giám sát tăng cường" },
  { rank: 4, branch: "CN Hà Nội – Đống Đa", ratio: "86,8%", count: "15 TS", action: "Theo dõi hàng tuần" },
  { rank: 5, branch: "CN Hải Phòng", ratio: "85,9%", count: "12 TS", action: "Nhắc định giá lại trong 30 ngày" },
];

export const riskMatrix = {
  columns: ["Nhóm 1 (Đủ TC)", "Nhóm 2 (Chú ý)", "Nhóm 3 (Dưới TC)", "Nhóm 4–5 (Nguy cơ/MLV)"],
  rows: [
    { group: "BĐS (RE + Owner Rights)", icon: "🏠", values: [1320, 98, 28, 9], total: 1455 },
    { group: "Tài chính (Bond+Dep+Gold+Stock)", icon: "💹", values: [620, 55, 18, 5], total: 698 },
    { group: "Hao mòn (Mach+Veh+Vessel+Aircraft)", icon: "⚙️", values: [348, 42, 11, 3], total: 404 },
    { group: "HH & Bảo lãnh (Commodity+Guar)", icon: "📦", values: [215, 38, 22, 15], total: 290 },
  ],
  totals: [2503, 233, 79, 32],
  grandTotal: 2847,
};

export const riskLevels = [
  { level: "good" as const, label: "THẤP (An toàn)", criteria: "TLĐBTD ≥ 133% VÀ Nhóm nợ 1 VÀ Định giá lại đúng hạn", count: 1842, pct: "64,7%", trend: "+2,1% (cải thiện)" },
  { level: "warning" as const, label: "TRUNG BÌNH (Chú ý)", criteria: "TLĐBTD 118–132% HOẶC Nhóm nợ 2 HOẶC Quá hạn định giá < 30 ngày", count: 783, pct: "27,5%", trend: "-1,4% (tăng nhẹ)" },
  { level: "critical" as const, label: "CAO (Xử lý ưu tiên)", criteria: "TLĐBTD < 118% HOẶC Nhóm nợ 3+ HOẶC Quá hạn định giá ≥ 30 ngày", count: 222, pct: "7,8%", trend: "+0,7% (đáng lo)" },
];

export interface PriorityRankRow {
  rank: string;
  level: "critical" | "serious" | "warning";
  code: string;
  group: string;
  branch: string;
  ratio: string;
  debtGroup: string;
  reason: string;
  action: string;
}

export const priorityRanking: PriorityRankRow[] = [
  { rank: "#1", level: "critical", code: "AVS-0023841", group: "Real Estate", branch: "HN-Hoàn Kiếm", ratio: "97,3%", debtGroup: "Nhóm 3", reason: "TLĐBTD < 105% + Nhóm nợ 3 + Pháp lý chưa rõ", action: "Họp ban tín dụng trước 30/6" },
  { rank: "#2", level: "critical", code: "AVS-0018732", group: "Guarantee", branch: "HCM-Quận 1", ratio: "N/A", debtGroup: "Nhóm 4", reason: "Bảo lãnh hết hạn 15/7 — chưa gia hạn", action: "Liên hệ bên bảo lãnh ngay" },
  { rank: "#3", level: "critical", code: "AVS-0031205", group: "Stock", branch: "HCM-Quận 1", ratio: "93,1%", debtGroup: "Nhóm 2", reason: "Giá CP giảm 32% — TLĐBTD dưới ngưỡng / phát sinh Coverage Gap", action: "Yêu cầu bổ sung TSBĐ" },
  { rank: "#4", level: "serious", code: "AVS-0009514", group: "Machinery", branch: "Hải Phòng", ratio: "88,7%", debtGroup: "Nhóm 2", reason: "Đời kinh tế còn < 6 tháng", action: "Định giá lại khẩn trước T7" },
  { rank: "#5", level: "serious", code: "AVS-0027631", group: "Real Estate", branch: "Đà Nẵng", ratio: "86,2%", debtGroup: "Nhóm 2", reason: "Quy hoạch thay đổi — giá trị giảm ước 20%", action: "Thẩm định lại pháp lý" },
  { rank: "#6", level: "serious", code: "AVS-0041832", group: "Bond", branch: "HN-Đống Đa", ratio: "85,9%", debtGroup: "Nhóm 2", reason: "TP đáo hạn trong 45 ngày", action: "Yêu cầu thay thế TSBĐ" },
  { rank: "#7", level: "warning", code: "AVS-0014509", group: "Vehicle", branch: "Cần Thơ", ratio: "84,3%", debtGroup: "Nhóm 1", reason: "Quá hạn định giá lại 42 ngày", action: "Lên kế hoạch định giá lại" },
  { rank: "#8", level: "warning", code: "AVS-0038274", group: "Deposit", branch: "HCM-Quận 7", ratio: "82,1%", debtGroup: "Nhóm 2", reason: "Tiết kiệm đáo hạn T7/2026", action: "Xác nhận gia hạn với KH" },
  { rank: "#9", level: "warning", code: "AVS-0022167", group: "Real Estate", branch: "Hà Nội", ratio: "81,7%", debtGroup: "Nhóm 1", reason: "Quá hạn định giá lại 31 ngày", action: "Lập lịch định giá trong tuần" },
  { rank: "#10", level: "warning", code: "AVS-0051093", group: "Commodity", branch: "Hải Dương", ratio: "79,4%", debtGroup: "Nhóm 2", reason: "Hàng hóa xuống cấp — tình trạng kho kém", action: "Kiểm tra thực địa kho hàng" },
];

export const actionMatrix = {
  columns: ["Tài chính (Bond/Dep/Gold/Stock)", "Bất động sản", "Hao mòn (Mach/Veh/...)", "HH & Bảo lãnh"],
  rows: [
    { level: "good" as const, label: "THẤP", actions: ["Theo dõi tự động. Chu kỳ review theo quy định", "Rà soát quy hoạch hàng quý", "Tính khấu hao định kỳ", "Kiểm tra kho 6 tháng/lần"] },
    { level: "warning" as const, label: "TRUNG BÌNH", actions: ["Nhắc đến hạn T-15, kiểm tra giá thị trường", "Định giá lại trước hạn. Xác minh pháp lý", "Đánh giá đời kinh tế còn lại", "Kiểm tra kho hàng tháng"] },
    { level: "serious" as const, label: "CHÚ Ý", actions: ["Yêu cầu bổ sung/thay thế TSBĐ tương đương", "Thẩm định độc lập. Báo cáo Hội sở", "Yêu cầu định giá lại khẩn", "Giám sát tình trạng hàng hóa"] },
    { level: "critical" as const, label: "CAO", actions: ["Họp ban tín dụng. Xét chuyển nhóm nợ", "Phát lệnh xử lý TSBĐ nếu cần", "Thanh lý / Thay thế ngay", "Kích hoạt điều khoản bảo lãnh"] },
  ],
};
