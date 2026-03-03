"use client";

import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";

const NAV = [
  { href: "/feed", icon: "◈", label: "FEED" },
  { href: "/explore", icon: "◎", label: "EXPLORE" },
  { href: "/groups", icon: "◉", label: "GROUPS" },
  { href: "/leaderboard", icon: "▲", label: "RANKS" },
  { href: "/profile", icon: "◐", label: "ME" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const notifications = useStore((s) => s.notifications);
  const clearNotification = useStore((s) => s.clearNotification);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex"
      style={{ background: "#0D0D0D", borderTop: "1px solid #1E1E1E" }}
    >
      {NAV.map((n) => {
        const active = pathname === n.href;
        return (
          <button
            key={n.href}
            onClick={() => {
              if (n.href === "/feed") clearNotification();
              router.push(n.href);
            }}
            className="flex-1 flex flex-col items-center gap-1 py-3 font-mono text-[9px] tracking-wider relative transition-colors"
            style={{ color: active ? "#C8FF00" : "#555" }}
          >
            <span className="text-lg leading-none">{n.icon}</span>
            {n.label}
            {n.href === "/feed" && notifications > 0 && (
              <span
                className="absolute top-2 right-1/4 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"
                style={{ background: "#C8FF00", color: "#0A0A0A" }}
              >
                {notifications}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
