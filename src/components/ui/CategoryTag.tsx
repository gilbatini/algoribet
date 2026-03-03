"use client";

export default function CategoryTag({ category }: { category: "soccer" | "politics" }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
      style={{ color: "#888", background: "#1E1E1E", border: "1px solid #2A2A2A" }}
    >
      {category === "soccer" ? "⚽" : "🗳️"} {category}
    </span>
  );
}
