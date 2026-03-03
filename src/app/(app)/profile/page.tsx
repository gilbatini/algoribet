"use client";

import { useStore } from "@/store/useStore";
import { USERS, ME_ID, getMarketById, getUserById } from "@/lib/data";
import Avatar from "@/components/ui/Avatar";
import StatusBadge from "@/components/ui/StatusBadge";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const bets = useStore((s) => s.bets);
  const groups = useStore((s) => s.groups);
  const logout = useStore((s) => s.logout);
  const router = useRouter();

  const me = USERS.find((u) => u.id === ME_ID)!;
  const myBets = bets.filter((b) => b.userId === ME_ID);
  const myGroups = groups.filter((g) => g.memberIds.includes(ME_ID));

  const won = myBets.filter((b) => b.status === "won").length;
  const lost = myBets.filter((b) => b.status === "lost").length;
  const pending = myBets.filter((b) => b.status === "pending").length;
  const resolved = won + lost;
  const accuracy = resolved > 0 ? Math.round((won / resolved) * 100) : me.accuracy;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const BADGES_CONFIG = [
    { emoji: "👑", label: "TOP PREDICTOR", desc: "#1 on global leaderboard", earned: me.badges.includes("👑") },
    { emoji: "📅", label: "VETERAN", desc: "30+ days active", earned: me.badges.includes("📅") },
    { emoji: "🔥", label: "ON A STREAK", desc: "3 correct picks in a row", earned: won >= 3 },
    { emoji: "⚡", label: "FIRST BET", desc: "Placed your first prediction", earned: myBets.length > 0 },
  ];

  const STAT_ROWS = [
    { label: "ACCURACY", value: `${accuracy}%`, color: "#C8FF00" },
    { label: "WINS", value: `${won}`, color: "#4ADE80" },
    { label: "LOSSES", value: `${lost}`, color: "#F87171" },
    { label: "PENDING", value: `${pending}`, color: "#FBBF24" },
    { label: "RANK", value: `#${me.rank}`, color: "#E8E8E8" },
  ];

  return (
    <div>
      {/* Profile header */}
      <div
        className="rounded-2xl p-6 mb-5 flex items-start gap-4"
        style={{ background: "#141414", border: "1px solid #2A2A2A" }}
      >
        <Avatar initials={me.initials} size={64} glow />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <h1
              className="text-4xl tracking-widest"
              style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}
            >
              {me.name}
            </h1>
            {me.badges.map((b, i) => <span key={i} className="text-xl">{b}</span>)}
          </div>
          <p className="font-mono text-xs" style={{ color: "#555" }}>
            Supports: <span style={{ color: "#888" }}>{me.team}</span>
          </p>
          <p className="font-mono text-[10px] mt-0.5" style={{ color: "#444" }}>
            Rank #{me.rank} globally
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="font-mono text-[10px] px-3 py-1.5 rounded-lg transition-all"
          style={{ border: "1px solid #2A2A2A", color: "#555" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#F87171";
            (e.currentTarget as HTMLElement).style.borderColor = "#F87171";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "#555";
            (e.currentTarget as HTMLElement).style.borderColor = "#2A2A2A";
          }}
        >
          LOG OUT
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-5 gap-2 mb-5">
        {STAT_ROWS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-3 text-center"
            style={{ background: "#141414", border: "1px solid #2A2A2A" }}
          >
            <div
              className="text-2xl mb-0.5"
              style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: stat.color }}
            >
              {stat.value}
            </div>
            <div className="font-mono text-[9px] tracking-widest" style={{ color: "#555" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="mb-5">
        <div className="font-mono text-[10px] tracking-widest mb-3" style={{ color: "#555" }}>
          BADGES
        </div>
        <div className="grid grid-cols-2 gap-2">
          {BADGES_CONFIG.map((badge) => (
            <div
              key={badge.label}
              className="rounded-xl p-3 flex items-center gap-3"
              style={{
                background: "#141414",
                border: `1px solid ${badge.earned ? "rgba(200,255,0,0.25)" : "#2A2A2A"}`,
                opacity: badge.earned ? 1 : 0.4,
              }}
            >
              <span className="text-2xl">{badge.emoji}</span>
              <div>
                <div
                  className="font-mono text-[10px] tracking-widest"
                  style={{ color: badge.earned ? "#C8FF00" : "#555" }}
                >
                  {badge.label}
                </div>
                <div className="font-mono text-[9px]" style={{ color: "#444" }}>
                  {badge.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Groups */}
      <div className="mb-5">
        <div className="font-mono text-[10px] tracking-widest mb-3" style={{ color: "#555" }}>
          MY GROUPS
        </div>
        <div className="flex flex-col gap-2">
          {myGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl px-4 py-3 flex items-center justify-between"
              style={{ background: "#141414", border: "1px solid #2A2A2A" }}
            >
              <div>
                <div className="font-mono text-sm" style={{ color: "#E8E8E8" }}>{group.name}</div>
                <div className="font-mono text-[10px]" style={{ color: "#555" }}>
                  {group.memberIds.length} members · code: <span style={{ color: "#C8FF00" }}>{group.code}</span>
                </div>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded"
                style={{ background: group.adminId === ME_ID ? "rgba(200,255,0,0.1)" : "#1E1E1E", color: group.adminId === ME_ID ? "#C8FF00" : "#555" }}>
                {group.adminId === ME_ID ? "ADMIN" : "MEMBER"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bet history */}
      <div>
        <div className="font-mono text-[10px] tracking-widest mb-3" style={{ color: "#555" }}>
          BET HISTORY
        </div>
        <div className="flex flex-col gap-2">
          {myBets.map((bet, i) => {
            const market = getMarketById(bet.marketId);
            if (!market) return null;
            return (
              <div
                key={bet.id}
                className="rounded-xl px-4 py-3 flex items-center gap-3 fade-up"
                style={{
                  background: "#141414",
                  border: "1px solid #2A2A2A",
                  animationDelay: `${i * 0.04}s`,
                }}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs truncate" style={{ color: "#888" }}>
                    {market.title}
                  </p>
                  <span className="font-mono text-[10px]" style={{ color: "#555" }}>
                    Pick:{" "}
                    <span style={{ color: bet.side === "YES" ? "#C8FF00" : "#F87171" }}>
                      {bet.side}
                    </span>
                  </span>
                </div>
                <StatusBadge status={bet.status} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
