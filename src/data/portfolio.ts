export const portfolioKpis = [
  {
    label: "Tổng giá trị TSBĐ",
    value: "42.800 tỷ đồng",
    trend: "+3,2% so với tháng trước",
    trendDirection: "up" as const,
  },
  {
    label: "Số lượng TSBĐ",
    value: "18.542",
    trend: "12 nhóm tài sản",
    trendDirection: "flat" as const,
  },
  {
    label: "Tỷ lệ bao phủ TB",
    value: "68,4%",
    trend: "TLĐBTD trung bình toàn danh mục",
    trendDirection: "flat" as const,
  },
  {
    label: "Cần xử lý",
    value: "127",
    trend: "TSBĐ quá hạn định giá lại",
    trendDirection: "down" as const,
    alert: true,
  },
];

export const assetAllocation = [
  { group: "Bất động sản", share: 38 },
  { group: "Cổ phiếu", share: 18 },
  { group: "Máy móc", share: 12 },
  { group: "Vàng", share: 8 },
  { group: "Vehicle", share: 7 },
  { group: "Guarantee", share: 6 },
  { group: "Deposit", share: 5 },
  { group: "Các nhóm khác", share: 6 },
];

export const heatmapRegions = ["Hà Nội", "TP.HCM", "Miền Trung", "Miền Tây", "Miền Bắc"];

export const heatmapRows: { group: string; values: number[] }[] = [
  { group: "Bất động sản", values: [62, 85, 71, 78, 65] },
  { group: "Cổ phiếu", values: [91, 95, 88, 95, 82] },
  { group: "Máy móc", values: [68, 79, 73, 85, 70] },
  { group: "Vàng", values: [55, 61, 58, 60, 57] },
  { group: "Hàng hóa", values: [80, 92, 84, 88, 76] },
];

export function heatmapBand(value: number): "good" | "warning" | "serious" | "critical" {
  if (value >= 135) return "good";
  if (value >= 118) return "warning";
  if (value >= 100) return "serious";
  return "critical";
}

export const topGapLoans = [
  { rank: 1, code: "KV-2024-001182", customer: "Cty TNHH ABC", group: "Cổ phiếu", debt: "5,2 tỷ", value: "5,8 tỷ", ratio: 110 },
  { rank: 2, code: "KV-2024-003471", customer: "Nguyễn Văn A", group: "Bất động sản", debt: "8,1 tỷ", value: "8,5 tỷ", ratio: 105 },
  { rank: 3, code: "KV-2023-009832", customer: "Cty CP XYZ", group: "Hàng hóa", debt: "3,3 tỷ", value: "3,5 tỷ", ratio: 94 },
  { rank: 4, code: "KV-2024-007241", customer: "Trần Thị B", group: "Máy móc", debt: "2,8 tỷ", value: "3,0 tỷ", ratio: 93 },
  { rank: 5, code: "KV-2022-015032", customer: "Cty TNHH DEF", group: "Cổ phiếu", debt: "6,4 tỷ", value: "7,0 tỷ", ratio: 91 },
  { rank: 6, code: "KV-2024-002811", customer: "Lê Văn C", group: "Bất động sản", debt: "12,5 tỷ", value: "13,8 tỷ", ratio: 91 },
  { rank: 7, code: "KV-2023-008832", customer: "Cty CP PQR", group: "Vehicle", debt: "1,9 tỷ", value: "2,1 tỷ", ratio: 90 },
  { rank: 8, code: "KV-2024-011002", customer: "Phạm Thị D", group: "Bất động sản", debt: "7,2 tỷ", value: "8,0 tỷ", ratio: 90 },
  { rank: 9, code: "KV-2023-006743", customer: "Cty TNHH MNO", group: "Hàng hóa", debt: "4,1 tỷ", value: "4,6 tỷ", ratio: 89 },
  { rank: 10, code: "KV-2024-004892", customer: "Hoàng Văn E", group: "Máy móc", debt: "3,6 tỷ", value: "4,1 tỷ", ratio: 88 },
];

export const ltvSnapshot = {
  label: "LTV bình quân — danh mục BĐS nhà ở (TT 14/2025/TT-NHNN)",
  value: "63,7%",
  note: "Trụ cột 1: LTV = Dư nợ / Giá trị TSBĐ (V) — căn cứ xác định hệ số rủi ro (RW 25–100% nhà ở đủ tiêu chuẩn; RW 20–50% NOXH) phục vụ tính RWA và CAR.",
};
