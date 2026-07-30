import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  GitCommitHorizontal,
  BellRing,
  Gauge,
  ChartScatter,
  Moon,
  Sun,
  ShieldCheck,
} from "lucide-react";
import { PortfolioOverview } from "./tabs/PortfolioOverview";
import { LifecycleTracker } from "./tabs/LifecycleTracker";
import { AlertCenter } from "./tabs/AlertCenter";
import { CoverageGap } from "./tabs/CoverageGap";
import { RiskAnalytics } from "./tabs/RiskAnalytics";

const TABS = [
  { key: "portfolio", label: "Tổng quan danh mục", icon: LayoutDashboard },
  { key: "lifecycle", label: "Vòng đời TSBĐ", icon: GitCommitHorizontal },
  { key: "alerts", label: "Trung tâm cảnh báo", icon: BellRing },
  { key: "coverage", label: "Coverage Gap & TLĐBTD", icon: Gauge },
  { key: "risk", label: "Phân tích rủi ro", icon: ChartScatter },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    return (localStorage.getItem("theme") as "light" | "dark") ?? "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return { theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("portfolio");
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen" style={{ background: "var(--surface-0)" }}>
      <header
        className="sticky top-0 z-20 border-b backdrop-blur"
        style={{ background: "color-mix(in srgb, var(--surface-1) 92%, transparent)", borderColor: "var(--border-hairline)" }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{ background: "var(--brand)" }}
            >
              <ShieldCheck className="h-5.5 w-5.5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                Collateral Lifecycle Dashboard
              </h1>
              <p className="text-xs leading-tight" style={{ color: "var(--text-secondary)" }}>
                Nền tảng quản trị vòng đời tài sản bảo đảm — Vietcombank
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="hidden rounded-full px-3 py-1 text-xs font-medium sm:inline-flex"
              style={{ background: "var(--brand-soft)", color: "var(--brand-strong)" }}
            >
              Dữ liệu minh hoạ
            </span>
            <button
              onClick={toggle}
              aria-label="Đổi giao diện sáng/tối"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors"
              style={{ borderColor: "var(--border-hairline)", color: "var(--text-secondary)" }}
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
                style={
                  active
                    ? { background: "var(--brand)", color: "#ffffff" }
                    : { background: "transparent", color: "var(--text-secondary)" }
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        {activeTab === "portfolio" && <PortfolioOverview />}
        {activeTab === "lifecycle" && <LifecycleTracker />}
        {activeTab === "alerts" && <AlertCenter />}
        {activeTab === "coverage" && <CoverageGap />}
        {activeTab === "risk" && <RiskAnalytics />}
      </main>

      <footer
        className="mx-auto max-w-[1400px] px-4 py-6 text-center text-xs sm:px-6"
        style={{ color: "var(--text-muted)" }}
      >
        Collateral Lifecycle Dashboard — VCB 2026 · Dữ liệu minh hoạ, phục vụ trình bày sáng kiến
      </footer>
    </div>
  );
}
