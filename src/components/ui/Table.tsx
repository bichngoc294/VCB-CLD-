import type { CSSProperties, ReactNode } from "react";

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--gridline)" }}>
      <table className="w-full min-w-max border-collapse text-sm">{children}</table>
    </div>
  );
}

export function Thead({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr style={{ background: "var(--surface-2)" }}>{children}</tr>
    </thead>
  );
}

const ALIGN_CLASS = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
} as const;

export function Th({ children, align = "left" }: { children: ReactNode; align?: "left" | "right" | "center" }) {
  return (
    <th
      className={`whitespace-nowrap border-b px-3 py-2.5 text-xs font-semibold uppercase tracking-wide ${ALIGN_CLASS[align]}`}
      style={{ borderColor: "var(--gridline)", color: "var(--text-secondary)" }}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  align = "left",
  className = "",
  style,
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <td
      className={`whitespace-nowrap border-b px-3 py-2.5 ${ALIGN_CLASS[align]} ${className}`}
      style={{ borderColor: "var(--gridline)", ...style }}
    >
      {children}
    </td>
  );
}

export function Tr({ children }: { children: ReactNode }) {
  return <tr className="transition-colors hover:[background:var(--surface-2)]">{children}</tr>;
}
