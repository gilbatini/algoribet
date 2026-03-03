"use client";

interface OddsBarProps {
  yes: number;
  no: number;
  showLabels?: boolean;
}

export default function OddsBar({ yes, no, showLabels = true }: OddsBarProps) {
  return (
    <div className="w-full">
      {showLabels && (
        <div className="flex justify-between mb-1.5 font-mono text-xs">
          <span style={{ color: "#C8FF00" }}>YES {yes}%</span>
          <span style={{ color: "#888" }}>NO {no}%</span>
        </div>
      )}
      <div className="flex h-1.5 rounded-full overflow-hidden" style={{ background: "#2A2A2A" }}>
        <div
          className="h-full rounded-l-full transition-all duration-300"
          style={{ width: `${yes}%`, background: "#C8FF00" }}
        />
        <div
          className="h-full rounded-r-full transition-all duration-300"
          style={{ width: `${no}%`, background: "#333" }}
        />
      </div>
    </div>
  );
}
