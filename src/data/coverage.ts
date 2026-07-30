export const coverageKpis = [
  { label: "TLĐBTD TB danh mục", value: "82,9%" },
  { label: "LTV tối đa (TT14/2025)", value: "97,3%" },
  { label: "TSBĐ TLĐBTD < 118%", value: "222 TS", alert: true },
  { label: "TSBĐ phát sinh Coverage Gap hôm nay", value: "34 TS", alert: true },
  { label: "TSBĐ cải thiện TLĐBTD vs. tháng trước", value: "+143 TS" },
];

export const legalNote =
  "LTV (Loan-to-Value = Dư nợ / Giá trị TSBĐ V, với V là giá trị định giá gần nhất được phê duyệt) theo Trụ cột 1 TT 14/2025/TT-NHNN là căn cứ bắt buộc xác định hệ số rủi ro (RW) cho danh mục khoản vay có TSBĐ là BĐS nhà ở (nhà ở đủ tiêu chuẩn: RW 25–100% tùy LTV; NOXH: RW 20–50% tùy LTV), phục vụ tính RWA và CAR theo Basel III. TLĐBTD = thước đo quản trị nội bộ; LTV = thước đo tuân thủ pháp lý Trụ cột 1.";

export interface BandRow {
  band: string;
  rating: "good" | "good2" | "warning" | "serious" | "critical" | "critical2" | "gap";
  count: number;
  pct: string;
  debt: string;
  value: string;
  action: string;
}

export const bandDistribution: BandRow[] = [
  { band: "≤ 50%", rating: "good", count: 428, pct: "15,0%", debt: "6.200", value: "13.100", action: "Không cần hành động" },
  { band: "51% – 65%", rating: "good2", count: 834, pct: "29,3%", debt: "14.800", value: "22.600", action: "Theo dõi định kỳ" },
  { band: "66% – 75%", rating: "warning", count: 580, pct: "20,4%", debt: "12.300", value: "17.200", action: "Nhắc định giá lại" },
  { band: "76% – 85%", rating: "serious", count: 783, pct: "27,5%", debt: "18.100", value: "22.400", action: "Rà soát hàng tuần" },
  { band: "86% – 95%", rating: "critical", count: 168, pct: "5,9%", debt: "5.400", value: "6.100", action: "Review ngay + đề xuất" },
  { band: "96% – 100%", rating: "critical2", count: 38, pct: "1,3%", debt: "3.100", value: "3.200", action: "Họp ban tín dụng" },
  { band: "> 100%", rating: "gap", count: 16, pct: "0,6%", debt: "1.800", value: "1.600", action: "Xử lý khẩn cấp" },
];

export interface GroupRatioRow {
  group: string;
  icon: string;
  avg: string;
  min: string;
  max: string;
  threshold: string;
  status: string;
  statusLevel: "good" | "warning" | "serious" | "critical";
}

export const groupRatioComparison: GroupRatioRow[] = [
  { group: "Real Estate", icon: "🏠", avg: "78,4%", min: "12,3%", max: "97,3%", threshold: "≤ 80%", status: "Nhiều TS vượt ngưỡng", statusLevel: "serious" },
  { group: "Owner Rights", icon: "🔑", avg: "74,2%", min: "15,0%", max: "91,5%", threshold: "≤ 75%", status: "TLĐBTD TB sát ngưỡng tối thiểu", statusLevel: "serious" },
  { group: "Bond", icon: "📜", avg: "52,3%", min: "8,1%", max: "76,4%", threshold: "≤ 80%", status: "An toàn", statusLevel: "good" },
  { group: "Deposit", icon: "💰", avg: "68,7%", min: "20,0%", max: "88,2%", threshold: "≤ 90%", status: "An toàn", statusLevel: "good" },
  { group: "Gold", icon: "🪙", avg: "61,4%", min: "25,3%", max: "82,1%", threshold: "≤ 75%", status: "Chú ý — Max vượt ngưỡng", statusLevel: "warning" },
  { group: "Stock", icon: "📈", avg: "71,8%", min: "10,5%", max: "93,1%", threshold: "≤ 50%", status: "Nhiều TS vượt ngưỡng", statusLevel: "critical" },
  { group: "Machinery", icon: "⚙️", avg: "83,4%", min: "40,2%", max: "96,8%", threshold: "≤ 70%", status: "TLĐBTD dưới ngưỡng tối thiểu", statusLevel: "critical" },
  { group: "Vehicle", icon: "🚗", avg: "79,2%", min: "35,1%", max: "91,7%", threshold: "≤ 70%", status: "TLĐBTD dưới ngưỡng tối thiểu", statusLevel: "critical" },
  { group: "Vessel", icon: "🚢", avg: "72,5%", min: "28,4%", max: "88,3%", threshold: "≤ 70%", status: "TLĐBTD TB sát ngưỡng tối thiểu", statusLevel: "serious" },
  { group: "Aircraft", icon: "✈️", avg: "65,1%", min: "30,0%", max: "79,4%", threshold: "≤ 60%", status: "Vượt ngưỡng một phần", statusLevel: "serious" },
  { group: "Commodity", icon: "📦", avg: "74,8%", min: "18,2%", max: "97,2%", threshold: "≤ 70%", status: "Max rất cao", statusLevel: "critical" },
  { group: "Guarantee", icon: "🤝", avg: "N/A", min: "N/A", max: "N/A", threshold: "Theo HĐ", status: "Kiểm tra ngày hết hạn", statusLevel: "warning" },
];

export const groupRatioTotal = { group: "TRUNG BÌNH DM", avg: "82,9%", min: "8,1%", max: "97,3%" };

export const valueIndexTrend = {
  months: ["T6/2025", "T9/2025", "T12/2025", "T3/2026", "T5/2026", "T6/2026"],
  series: [
    { group: "Real Estate", icon: "🏠", values: [100, 103, 107, 104, 102, 101], trendLabel: "+1,0% Ổn định", direction: "up" as const },
    { group: "Owner Rights", icon: "🔑", values: [100, 102, 105, 103, 101, 100], trendLabel: "+0,0% Đi ngang", direction: "flat" as const },
    { group: "Bond", icon: "📜", values: [100, 98, 101, 103, 105, 104], trendLabel: "+4,0% Tăng nhẹ", direction: "up" as const },
    { group: "Deposit", icon: "💰", values: [100, 101, 102, 104, 105, 106], trendLabel: "+6,0% Ổn định", direction: "up" as const },
    { group: "Gold", icon: "🪙", values: [100, 108, 115, 118, 121, 120], trendLabel: "+20% Tăng mạnh", direction: "up" as const },
    { group: "Stock", icon: "📈", values: [100, 94, 89, 85, 82, 81], trendLabel: "-19% Giảm mạnh", direction: "down" as const },
    { group: "Machinery", icon: "⚙️", values: [100, 96, 91, 87, 83, 80], trendLabel: "-20% Khấu hao", direction: "down" as const },
    { group: "Vehicle", icon: "🚗", values: [100, 97, 93, 90, 87, 85], trendLabel: "-15% Khấu hao", direction: "down" as const },
    { group: "Vessel", icon: "🚢", values: [100, 98, 96, 95, 93, 92], trendLabel: "-8,0% Giảm dần", direction: "down" as const },
    { group: "Aircraft", icon: "✈️", values: [100, 99, 98, 97, 96, 95], trendLabel: "-5,0% Giảm nhẹ", direction: "down" as const },
    { group: "Commodity", icon: "📦", values: [100, 103, 97, 94, 91, 89], trendLabel: "-11% Biến động", direction: "down" as const },
    { group: "Guarantee", icon: "🤝", values: [100, 100, 100, 100, 100, 100], trendLabel: "+0,0% Theo HĐ", direction: "flat" as const },
  ],
  portfolioAvg: [100, 101, 103, 102, 101, 100],
};

export const ratioTimeSeries = {
  months: ["T6/25", "T9/25", "T12/25", "T3/26", "T4/26", "T5/26", "T6/26"],
  series: [
    { group: "Tài chính (Bond/Dep/Gold/Stock)", icon: "💹", values: [64.2, 63.8, 62.1, 63.4, 64.1, 65.2, 65.8], delta: "+1,6%" },
    { group: "Bất động sản (RE + OR)", icon: "🏠", values: [76.8, 77.1, 77.8, 78.0, 78.2, 78.5, 78.7], delta: "+1,9%" },
    { group: "Hao mòn (Mach/Veh/Vessel/Aircraft)", icon: "⚙️", values: [79.4, 80.8, 82.3, 83.7, 84.1, 84.8, 85.2], delta: "+5,8%" },
    { group: "HH & Bảo lãnh", icon: "📦", values: [71.3, 72.4, 74.1, 75.2, 75.8, 76.4, 77.1], delta: "+5,8%" },
  ],
  total: { group: "DANH MỤC TỔNG THỂ", values: [76.3, 77.0, 78.2, 79.1, 79.8, 80.9, 82.9], delta: "+6,6%" },
};

export interface AnomalyRow {
  code: string;
  groupBranch: string;
  cause: string;
  before: string;
  after: string;
  delta: string;
  level: "critical" | "warning";
  action: string;
}

export const anomalyAlerts: AnomalyRow[] = [
  { code: "AVS-0031205", groupBranch: "Stock / HCM-Q1", cause: "Giá CP VIC giảm 32% sau kết quả Q1/2026 kém kỳ vọng", before: "61,2%", after: "93,1%", delta: "+31,9%", level: "critical", action: "Yêu cầu bổ sung/thay thế TS ngay" },
  { code: "AVS-0041298", groupBranch: "Commodity / Hải Dương", cause: "Giá lúa giảm 18% — hàng hóa lưu kho xuống cấp", before: "68,4%", after: "91,7%", delta: "+23,3%", level: "critical", action: "Kiểm tra thực địa + định giá lại" },
  { code: "AVS-0018934", groupBranch: "Machinery / Đà Nẵng", cause: "Thiết bị ngừng hoạt động, khấu hao đẩy nhanh", before: "75,2%", after: "95,4%", delta: "+20,2%", level: "critical", action: "Thẩm định độc lập trong 15 ngày" },
  { code: "AVS-0024571", groupBranch: "Stock / HN-Đống Đa", cause: "Giá CP HPG giảm 21% theo thị trường", before: "58,3%", after: "73,8%", delta: "+15,5%", level: "warning", action: "Theo dõi sát — tiếp cận ngưỡng" },
  { code: "AVS-0037802", groupBranch: "Vehicle / Cần Thơ", cause: "Xe 8 năm tuổi, chỉ số khấu hao tăng vượt kế hoạch", before: "71,4%", after: "85,9%", delta: "+14,5%", level: "warning", action: "Yêu cầu định giá lại trong 30 ngày" },
  { code: "AVS-0009331", groupBranch: "Real Estate / HN", cause: "Khu vực quy hoạch thay đổi — giá trị giảm ước 12%", before: "72,8%", after: "85,1%", delta: "+12,3%", level: "warning", action: "Thẩm định pháp lý + định giá lại" },
  { code: "AVS-0052108", groupBranch: "Commodity / TP.HCM", cause: "Giá thép giảm 10% theo thị trường quốc tế", before: "68,9%", after: "78,3%", delta: "+9,4%", level: "warning", action: "Nhắc định giá lại trong 45 ngày" },
  { code: "AVS-0016745", groupBranch: "Gold / Hà Nội", cause: "Giá vàng giảm 5% sau chính sách NHNN", before: "57,3%", after: "63,2%", delta: "+5,9%", level: "warning", action: "Cập nhật giá — chưa vượt ngưỡng" },
];

export interface ThresholdRow {
  group: string;
  icon: string;
  green: string;
  yellow: string;
  orange: string;
  red: string;
  source: string;
}

export const thresholdConfig: ThresholdRow[] = [
  { group: "Bất động sản (RE + Owner Rights)", icon: "🏠", green: "≤ 70%", yellow: "71–80%", orange: "81–85%", red: "> 85%", source: "TT11/2021 + Chính sách VCB" },
  { group: "Tài chính (Bond/Dep/Stock/Gold)", icon: "💹", green: "≤ 50%", yellow: "51–65%", orange: "66–75%", red: "> 75%", source: "Basel II + Quy định nội bộ VCB" },
  { group: "Hao mòn (Mach/Veh/Vessel/Aircraft)", icon: "⚙️", green: "≤ 60%", yellow: "61–70%", orange: "71–75%", red: "> 75%", source: "Thẩm định nội bộ + Quy trình định giá VCB" },
  { group: "Hàng hóa & Bảo lãnh", icon: "📦", green: "≤ 60%", yellow: "61–70%", orange: "71–80%", red: "> 80%", source: "Quy định nội bộ VCB" },
];

export const drilldownHistory = [
  { milestone: "T6/2025 (Nhận TS)", value: "30,4", ratio: "61,2%", level: "good" as const },
  { milestone: "T9/2025", value: "28,1", ratio: "66,2%", level: "warning" as const },
  { milestone: "T12/2025", value: "26,3", ratio: "70,7%", level: "warning" as const },
  { milestone: "T3/2026", value: "24,5", ratio: "75,9%", level: "serious" as const },
  { milestone: "T5/2026", value: "22,1", ratio: "84,2%", level: "critical" as const },
  { milestone: "T6/2026 (Hôm nay)", value: "19,9", ratio: "93,5%", level: "critical" as const },
];

export const drilldownInfo = {
  code: "AVS-0031205",
  group: "Stock (Cổ phiếu VIC)",
  branch: "HCM – Quận 1",
  customer: "Nguyễn Văn A (CIF-0018732)",
  debt: "18,6 tỷ VNĐ",
  minThreshold: "75%",
  status: "TLĐBTD dưới ngưỡng / Coverage Gap",
  officer: "Trần Thị B – ext. 2341",
  action: "Bổ sung TS hoặc thu hẹp dư nợ xuống ≤ 14,9 tỷ để TLĐBTD ≥ 133% (Coverage Gap = 0)",
};
