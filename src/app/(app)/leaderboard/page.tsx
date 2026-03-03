"use client";

import { useState } from "react";
import { USERS, ME_ID } from "@/lib/data";
import Avatar from "@/components/ui/Avatar";

const PERIODS = ["ALL TIME", "THIS MONTH", "THIS WEEK"] as const;
type Period = (typeof PERIODS)[number];

const sorted = [...USERS].sort((a, b) => a.rank - b.rank);

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<Period>("ALL TIME");

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1
          className="text-4xl tracking-widest"
          style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}
        >
          GLOBAL LEADERBOARD
        </h1>
        <p className="font-mono text-xs mt-0.5" style={{ color: "#555" }}>
          Ranked by accuracy · {USERS.length} players
        </p>
      </div>

      {/* Period filter */}
      <div className="flex gap-1 mb-6 p-1 rounded-lg" style={{ background: "#0F0F0F" }}>
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className="flex-1 py-2 rounded-md font-mono text-[10px] tracking-widest uppercase transition-all"
            style={{
              background: period === p ? "#C8FF00" : "transparent",
              color: period === p ? "#0A0A0A" : "#555",
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[sorted[1], sorted[0], sorted[2]].map((user, idx) => {
          if (!user) return null;
          const isFirst = idx === 1;
          const podiumRank = idx === 0 ? 2 : idx === 1 ? 1 : 3;
          const isMe = user.id === ME_ID;

          return (
            <div
              key={user.id}
              className="rounded-xl p-3 text-center fade-up"
              style={{
                background: isFirst ? "rgba(200,255,0,0.06)" : "#141414",
                border: `1px solid ${isFirst ? "#C8FF00" : "#2A2A2A"}`,
                animationDelay: `${idx * 0.08}s`,
                marginTop: isFirst ? 0 : 16,
              }}
            >
              <div
                className="text-2xl mb-1"
                style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: isFirst ? "#C8FF00" : "#555" }}
              >
                #{podiumRank}
              </div>
              <div className="flex justify-center mb-2">
                <Avatar initials={user.initials} size={isFirst ? 44 : 36} glow={isFirst} />
              </div>
              <div className="font-mono text-xs truncate" style={{ color: isMe ? "#C8FF00" : "#E8E8E8" }}>
                {user.name} {user.badges.join("")}
              </div>
              <div
                className="text-2xl mt-1"
                style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: isFirst ? "#C8FF00" : "#888" }}
              >
                {user.accuracy}%
              </div>
              <div className="font-mono text-[10px]" style={{ color: "#555" }}>
                {user.wins}W / {user.losses}L
              </div>
            </div>
          );
        })}
      </div>

      {/* Full rankings */}
      <div className="flex flex-col gap-2">
        {sorted.map((user, i) => {
          const isMe = user.id === ME_ID;
          return (
            <div
              key={user.id}
              className="rounded-xl px-4 py-3 flex items-center gap-3 fade-up"
              style={{
                background: isMe ? "rgba(200,255,0,0.04)" : "#141414",
                border: `1px solid ${isMe ? "rgba(200,255,0,0.3)" : "#2A2A2A"}`,
                animationDelay: `${i * 0.04}s`,
              }}
            >
              {/* Rank */}
              <div
                className="w-8 text-center shrink-0"
                style={{
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: 20,
                  color: user.rank === 1 ? "#C8FF00" : user.rank <= 3 ? "#888" : "#444",
                }}
              >
                {user.rank}
              </div>

              <Avatar initials={user.initials} size={32} glow={user.rank === 1} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className="font-mono text-sm"
                    style={{ color: isMe ? "#C8FF00" : "#E8E8E8" }}
                  >
                    {user.name}
                  </span>
                  {user.badges.map((b, bi) => (
                    <span key={bi} className="text-sm">{b}</span>
                  ))}
                  {isMe && (
                    <span
                      className="font-mono text-[9px] px-1.5 py-0.5 rounded"
                      style={{ background: "rgba(200,255,0,0.15)", color: "#C8FF00" }}
                    >
                      YOU
                    </span>
                  )}
                </div>
                <div className="font-mono text-[10px]" style={{ color: "#555" }}>
                  {user.wins}W · {user.losses}L · {user.team}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div
                  className="text-xl"
                  style={{
                    fontFamily: "var(--font-bebas), Impact, sans-serif",
                    color: isMe ? "#C8FF00" : "#E8E8E8",
                  }}
                >
                  {user.accuracy}%
                </div>
                <div className="font-mono text-[10px]" style={{ color: "#555" }}>
                  accuracy
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
