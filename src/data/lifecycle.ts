export type LifecycleStageStatus = "done" | "warning" | "overdue" | "pending";

export interface LifecycleStage {
  key: string;
  title: string;
  date: string | null;
  status: LifecycleStageStatus;
  details: { label: string; value: string }[];
}

export const lifecycleAssetCode = "RE-HN-2022-00842";

export const lifecycleStages: LifecycleStage[] = [
  {
    key: "initial",
    title: "Định giá ban đầu",
    date: "15/03/2022",
    status: "done",
    details: [
      { label: "Giá trị", value: "12,5 tỷ" },
      { label: "Đơn vị ĐG", value: "TTĐG VCB" },
      { label: "Phương pháp", value: "So sánh" },
    ],
  },
  {
    key: "received",
    title: "Nhận TSBĐ",
    date: "20/03/2022",
    status: "done",
    details: [
      { label: "Ký HĐTC", value: "20/03/2022" },
      { label: "Hồ sơ pháp lý", value: "Đủ" },
      { label: "Cán bộ", value: "Nguyễn V.A" },
    ],
  },
  {
    key: "reval1",
    title: "Định giá lại lần 1",
    date: "18/03/2023",
    status: "done",
    details: [
      { label: "Giá trị", value: "11,8 tỷ" },
      { label: "Thay đổi", value: "-5,6%" },
      { label: "Nguyên nhân", value: "Thị trường" },
    ],
  },
  {
    key: "reval2",
    title: "Định giá lại lần 2",
    date: "22/03/2024",
    status: "warning",
    details: [
      { label: "Giá trị", value: "10,9 tỷ" },
      { label: "Thay đổi", value: "-7,6%" },
      { label: "Cảnh báo", value: "TLĐBTD < 125%" },
    ],
  },
  {
    key: "reval3",
    title: "Định giá lại lần 3",
    date: null,
    status: "overdue",
    details: [
      { label: "Trạng thái", value: "Chưa thực hiện" },
      { label: "Số ngày quá hạn", value: "79" },
      { label: "Cán bộ phụ trách", value: "Trần T.B" },
    ],
  },
  {
    key: "disposal",
    title: "Xử lý tài sản",
    date: null,
    status: "pending",
    details: [
      { label: "Trạng thái", value: "Chưa phát sinh" },
      { label: "Ghi chú", value: "Đang theo dõi" },
    ],
  },
];

export const collateralProfile = {
  code: "RE-HN-2022-00842",
  type: "Bất động sản — Nhà ở riêng lẻ",
  address: "45 Nguyễn Huệ, Hoàn Kiếm, Hà Nội",
  initialValue: "12.500.000.000 VNĐ",
  latestValue: "10.900.000.000 VNĐ (22/03/2024)",
  change: "-12,8% kể từ định giá lần đầu",
  linkedLoan: "KV-2022-015032 — Lê Văn C",
  currentDebt: "9.800.000.000 VNĐ",
  currentRatio: "111,2%",
  ratioStatus: "Cần theo dõi (Coverage Gap: 0)",
  revalCycle: "12 tháng (theo quy định nội bộ VCB)",
  legalStatus: "Hồ sơ đầy đủ — Không tranh chấp",
  officer: "Trần Thị Bình — Chi nhánh Hoàn Kiếm",
};
