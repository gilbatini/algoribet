"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { MARKETS, USERS, GROUPS, getMarketById, ME_ID } from "@/lib/data";
import MarketCard from "@/components/ui/MarketCard";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import OddsBar from "@/components/ui/OddsBar";

const FILTERS = ["ALL", "SOCCER", "POLITICS"] as const;
type Filter = (typeof FILTERS)[number];

export default function FeedPage() {
  const bets = useStore((s) => s.bets);
  const placeBet = useStore((s) => s.placeBet);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [betModal, setBetModal] = useState<(typeof MARKETS)[0] | null>(null);
  const [betSide, setBetSide] = useState<"YES" | "NO" | null>(null);

  const myBets = bets.filter((b) => b.userId === ME_ID);

  const filtered = myBets.filter((b) => {
    const market = getMarketById(b.marketId);
    if (!market) return false;
    if (filter === "ALL") return true;
    return market.category.toUpperCase() === filter;
  });

  const pending = filtered.filter((b) => b.status === "pending");
  const resolved = filtered.filter((b) => b.status !== "pending");

  const handleConfirmBet = () => {
    if (!betModal || !betSide) return;
    placeBet(betModal.id, "g1", betSide);
    setBetModal(null);
    setBetSide(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="text-4xl tracking-widest"
            style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}
          >
            YOUR BETS
          </h1>
          <p className="font-mono text-xs mt-0.5" style={{ color: "#555" }}>
            {pending.length} active · {resolved.length} resolved
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-md transition-all"
            style={{
              background: filter === f ? "#C8FF00" : "#141414",
              color: filter === f ? "#0A0A0A" : "#666",
              border: filter === f ? "none" : "1px solid #2A2A2A",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Active bets */}
      {pending.length > 0 && (
        <div className="mb-8">
          <div
            className="font-mono text-[10px] tracking-widest mb-3"
            style={{ color: "#555" }}
          >
            ACTIVE BETS
          </div>
          <div className="flex flex-col gap-3">
            {pending.map((bet, i) => {
              const market = getMarketById(bet.marketId);
              if (!market) return null;
              const group = GROUPS.find((g) => g.id === bet.groupId);
              return (
                <div
                  key={bet.id}
                  className="rounded-xl p-4 fade-up"
                  style={{
                    background: "#141414",
                    border: "1px solid #2A2A2A",
                    animationDelay: `${i * 0.06}s`,
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="font-mono text-sm flex-1" style={{ color: "#E8E8E8" }}>
                      {market.title}
                    </p>
                    <span
                      className="shrink-0 font-mono text-[10px] tracking-wider px-2 py-0.5 rounded"
                      style={{
                        color: bet.side === "YES" ? "#C8FF00" : "#F87171",
                        background: bet.side === "YES" ? "rgba(200,255,0,0.1)" : "rgba(248,113,113,0.1)",
                      }}
                    >
                      {bet.side}
                    </span>
                  </div>
                  <OddsBar yes={market.yes} no={market.no} />
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-mono text-[10px]" style={{ color: "#555" }}>
                      {group?.name ?? "—"} · closes {market.closes}
                    </span>
                    <StatusBadge status={bet.status} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Resolved bets */}
      {resolved.length > 0 && (
        <div>
          <div
            className="font-mono text-[10px] tracking-widest mb-3"
            style={{ color: "#555" }}
          >
            RESOLVED
          </div>
          <div className="flex flex-col gap-3">
            {resolved.map((bet, i) => {
              const market = getMarketById(bet.marketId);
              if (!market) return null;
              return (
                <div
                  key={bet.id}
                  className="rounded-xl px-4 py-3 flex items-center gap-3 fade-up"
                  style={{
                    background: "#141414",
                    border: "1px solid #2A2A2A",
                    animationDelay: `${i * 0.06}s`,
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
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">◎</div>
          <p className="font-mono text-sm" style={{ color: "#555" }}>
            No bets yet. Head to{" "}
            <a href="/explore" style={{ color: "#C8FF00" }}>
              Explore
            </a>{" "}
            to place one.
          </p>
        </div>
      )}

      {/* Bet modal */}
      {betModal && (
        <Modal title="PLACE YOUR BET" onClose={() => { setBetModal(null); setBetSide(null); }}>
          <p className="font-mono text-sm mb-4" style={{ color: "#888" }}>
            {betModal.title}
          </p>
          <OddsBar yes={betModal.yes} no={betModal.no} />
          <div className="flex gap-3 mt-5 mb-5">
            {(["YES", "NO"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setBetSide(s)}
                className="flex-1 py-4 rounded-lg transition-all"
                style={{
                  border: `2px solid ${betSide === s ? (s === "YES" ? "#C8FF00" : "#F87171") : "#2A2A2A"}`,
                  background: betSide === s ? (s === "YES" ? "rgba(200,255,0,0.08)" : "rgba(248,113,113,0.08)") : "transparent",
                  color: betSide === s ? (s === "YES" ? "#C8FF00" : "#F87171") : "#555",
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: 24,
                  letterSpacing: 3,
                }}
              >
                {s} {s === "YES" ? betModal.yes : betModal.no}%
              </button>
            ))}
          </div>
          <button
            onClick={handleConfirmBet}
            disabled={!betSide}
            className="w-full py-3 rounded-lg transition-all"
            style={{
              background: betSide ? "#C8FF00" : "#1E1E1E",
              color: betSide ? "#0A0A0A" : "#444",
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: 20,
              letterSpacing: 3,
            }}
          >
            CONFIRM BET
          </button>
        </Modal>
      )}
    </div>
  );
}
