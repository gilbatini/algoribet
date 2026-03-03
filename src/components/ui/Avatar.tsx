"use client";

interface AvatarProps {
  initials: string;
  size?: number;
  glow?: boolean;
  className?: string;
}

export default function Avatar({ initials, size = 36, glow = false }: AvatarProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #C8FF00 0%, #8fb300 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Bebas Neue', Impact, sans-serif",
        fontSize: size * 0.38,
        color: "#0A0A0A",
        letterSpacing: 1,
        boxShadow: glow ? "0 0 14px rgba(200,255,0,0.45)" : undefined,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}
