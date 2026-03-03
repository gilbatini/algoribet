"use client";

type Status = "pending" | "won" | "lost" | "approved" | "rejected";

const CONFIG: Record<Status, { label: string; color: string; bg: string }> = {
  pending: { label: "PENDING", color: "#FBBF24", bg: "rgba(251,191,36,0.12)" },
  won: { label: "WON", color: "#4ADE80", bg: "rgba(74,222,128,0.12)" },
  lost: { label: "LOST", color: "#F87171", bg: "rgba(248,113,113,0.12)" },
  approved: { label: "APPROVED", color: "#4ADE80", bg: "rgba(74,222,128,0.12)" },
  rejected: { label: "REJECTED", color: "#F87171", bg: "rgba(248,113,113,0.12)" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const cfg = CONFIG[status];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
      style={{ color: cfg.color, background: cfg.bg }}
    >
      {cfg.label}
    </span>
  );
}
