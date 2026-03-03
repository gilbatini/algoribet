"use client";

import { usePathname, useRouter } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import { USERS, ME_ID } from "@/lib/data";
import { useStore } from "@/store/useStore";

const NAV = [
  { href: "/feed", icon: "◈", label: "FEED" },
  { href: "/explore", icon: "◎", label: "EXPLORE" },
  { href: "/groups", icon: "◉", label: "GROUPS" },
  { href: "/leaderboard", icon: "▲", label: "RANKS" },
  { href: "/profile", icon: "◐", label: "PROFILE" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const notifications = useStore((s) => s.notifications);
  const clearNotification = useStore((s) => s.clearNotification);
  const me = USERS.find((u) => u.id === ME_ID)!;

  return (
    <aside
      className="hidden md:flex flex-col gap-1 shrink-0 sticky top-0 h-screen"
      style={{
        width: 200,
        background: "#0D0D0D",
        borderRight: "1px solid #1E1E1E",
        padding: "28px 16px",
      }}
    >
      {/* Logo */}
      <div
        className="text-3xl tracking-widest mb-8 pl-2"
        style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", color: "#C8FF00" }}
      >
        ALGORIBET
      </div>

      {/* Nav items */}
      {NAV.map((n) => {
        const active = pathname === n.href;
        return (
          <button
            key={n.href}
            onClick={() => {
              if (n.href === "/feed") clearNotification();
              router.push(n.href);
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg font-mono text-xs tracking-wider transition-all text-left w-full"
            style={{
              background: active ? "rgba(200,255,0,0.08)" : "transparent",
              color: active ? "#C8FF00" : "#666",
              borderLeft: active ? "2px solid #C8FF00" : "2px solid transparent",
            }}
            onMouseEnter={(e) => {
              if (!active) {
                (e.currentTarget as HTMLElement).style.color = "#C8FF00";
                (e.currentTarget as HTMLElement).style.background = "rgba(200,255,0,0.04)";
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                (e.currentTarget as HTMLElement).style.color = "#666";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }
            }}
          >
            <span className="text-base">{n.icon}</span>
            <span className="flex-1">{n.label}</span>
            {n.href === "/feed" && notifications > 0 && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full"
                style={{
                  background: "#C8FF00",
                  color: "#0A0A0A",
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                }}
              >
                {notifications}
              </span>
            )}
          </button>
        );
      })}

      {/* User footer */}
      <div className="mt-auto pl-2">
        <div className="flex items-center gap-2">
          <Avatar initials={me.initials} size={28} glow />
          <div>
            <div className="font-mono text-xs" style={{ color: "#E8E8E8" }}>
              {me.name}
            </div>
            <div className="font-mono text-[10px]" style={{ color: "#444" }}>
              #{me.rank} global
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
