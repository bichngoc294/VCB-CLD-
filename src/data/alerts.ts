export const alertSummary = [
  { level: "critical" as const, label: "Quá hạn định giá", count: "127 TSBĐ", sub: "Cần xử lý ngay" },
  { level: "warning" as const, label: "Sắp đến hạn (≤90 ngày)", count: "384 TSBĐ", sub: "Trong 30–90 ngày tới" },
  { level: "good" as const, label: "Bình thường", count: "17.031 TSBĐ", sub: "Trong hạn định giá" },
];

export interface PriorityAsset {
  level: "critical" | "warning" | "good";
  code: string;
  customer: string;
  group: string;
  value: string;
  ratio: string;
  lastValuation: string;
  status: string;
}

export const priorityAssets: PriorityAsset[] = [
  { level: "critical", code: "TS-001", customer: "Cty CP ABC", group: "Cổ phiếu", value: "5,8 tỷ", ratio: "110%", lastValuation: "15/01/2025", status: "Quá hạn 143 ngày" },
  { level: "critical", code: "TS-002", customer: "Nguyễn V.A", group: "BĐS", value: "8,5 tỷ", ratio: "105%", lastValuation: "20/02/2025", status: "Quá hạn 107 ngày" },
  { level: "critical", code: "TS-003", customer: "Cty TNHH XY", group: "Hàng hóa", value: "3,5 tỷ", ratio: "94%", lastValuation: "01/03/2025", status: "Quá hạn 98 ngày" },
  { level: "warning", code: "TS-004", customer: "Trần T.B", group: "Máy móc", value: "3,0 tỷ", ratio: "83%", lastValuation: "10/05/2025", status: "Còn 15 ngày" },
  { level: "warning", code: "TS-005", customer: "Cty CP DEF", group: "BĐS", value: "7,0 tỷ", ratio: "91%", lastValuation: "15/05/2025", status: "Còn 20 ngày" },
  { level: "warning", code: "TS-006", customer: "Lê V.C", group: "Vehicle", value: "2,1 tỷ", ratio: "76%", lastValuation: "01/06/2025", status: "Còn 37 ngày" },
  { level: "good", code: "TS-007", customer: "Cty TNHH MN", group: "Vàng", value: "4,8 tỷ", ratio: "62%", lastValuation: "15/09/2025", status: "Còn 113 ngày" },
  { level: "good", code: "TS-008", customer: "Phạm T.D", group: "BĐS", value: "13,8 tỷ", ratio: "71%", lastValuation: "20/11/2025", status: "Còn 179 ngày" },
];

export interface EventAlert {
  level: "critical" | "warning";
  time: string;
  code: string;
  type: string;
  detail: string;
}

export const eventAlerts: EventAlert[] = [
  {
    level: "critical",
    time: "09/06/2026 08:12",
    code: "TS-001",
    type: "TLĐBTD dưới ngưỡng / Coverage Gap",
    detail: "TLĐBTD giảm từ 105% → 91% do giá cổ phiếu giảm mạnh; phát sinh Coverage Gap. Khoản vay: KV-2024-001182.",
  },
  {
    level: "critical",
    time: "08/06/2026 14:30",
    code: "TS-003",
    type: "Hiệu lực sắp hết",
    detail: "Bảo lãnh ngân hàng liên kết còn 12 ngày hiệu lực. Cần gia hạn hoặc thay thế TSBĐ.",
  },
  {
    level: "warning",
    time: "07/06/2026 09:00",
    code: "TS-004",
    type: "Đến hạn định giá",
    detail: "TSBĐ máy móc sẽ đến hạn định giá lại trong 15 ngày. Cần đặt lịch với TTĐG.",
  },
  {
    level: "warning",
    time: "06/06/2026 11:45",
    code: "TS-005",
    type: "Giá trị giảm >10%",
    detail: "Giá trị BĐS giảm 10,3% so với lần định giá trước theo chỉ số thị trường khu vực.",
  },
];
