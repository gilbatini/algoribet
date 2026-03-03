"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { MARKETS, ME_ID } from "@/lib/data";
import MarketCard from "@/components/ui/MarketCard";
import Modal from "@/components/ui/Modal";
import OddsBar from "@/components/ui/OddsBar";

const FILTERS = ["ALL", "SOCCER", "POLITICS"] as const;
type Filter = (typeof FILTERS)[number];

export default function ExplorePage() {
  const bets = useStore((s) => s.bets);
  const groups = useStore((s) => s.groups);
  const placeBet = useStore((s) => s.placeBet);
  const propose = useStore((s) => s.propose);

  const [filter, setFilter] = useState<Filter>("ALL");
  const [search, setSearch] = useState("");
  const [betModal, setBetModal] = useState<(typeof MARKETS)[0] | null>(null);
  const [proposeModal, setProposeModal] = useState<(typeof MARKETS)[0] | null>(null);
  const [betSide, setBetSide] = useState<"YES" | "NO" | null>(null);
  const [selectedGroup, setSelectedGroup] = useState("");

  const myGroups = groups.filter((g) => g.memberIds.includes(ME_ID));
  const myBets = bets.filter((b) => b.userId === ME_ID);

  const filtered = MARKETS.filter((m) => {
    const matchCat = filter === "ALL" || m.category.toUpperCase() === filter;
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleConfirmBet = () => {
    if (!betModal || !betSide) return;
    placeBet(betModal.id, myGroups[0]?.id ?? "g1", betSide);
    setBetModal(null);
    setBetSide(null);
  };

  const handlePropose = () => {
    if (!proposeModal || !selectedGroup) return;
    propose(proposeModal.id, selectedGroup);
    setProposeModal(null);
    setSelectedGroup("");
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1
          className="text-4xl tracking-widest"
          style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}
        >
          EXPLORE MARKETS
        </h1>
        <p className="font-mono text-xs mt-0.5" style={{ color: "#555" }}>
          {MARKETS.length} markets · Mock Polymarket data
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search markets..."
        className="w-full px-4 py-2.5 rounded-lg font-mono text-sm mb-4 transition-all"
        style={{ background: "#141414", border: "1px solid #2A2A2A", color: "#E8E8E8" }}
      />

      {/* Filters */}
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

      {/* Market list */}
      <div className="flex flex-col gap-3">
        {filtered.map((market, i) => {
          const userBet = myBets.find((b) => b.marketId === market.id);
          return (
            <div key={market.id} className="fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <MarketCard
                market={market}
                userBet={userBet}
                userGroups={myGroups}
                onBet={(m) => { setBetModal(m); setBetSide(null); }}
                onPropose={(m) => { setProposeModal(m); setSelectedGroup(""); }}
              />
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-mono text-sm" style={{ color: "#555" }}>
            No markets match your search.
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
                  background: betSide === s
                    ? s === "YES" ? "rgba(200,255,0,0.08)" : "rgba(248,113,113,0.08)"
                    : "transparent",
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
          {myGroups.length > 1 && (
            <div className="mb-4">
              <label className="font-mono text-[10px] tracking-widest mb-2 block" style={{ color: "#555" }}>
                BET IN GROUP
              </label>
              <div className="flex gap-2">
                {myGroups.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGroup(g.id)}
                    className="flex-1 py-2 px-3 rounded-lg font-mono text-xs transition-all"
                    style={{
                      border: `1px solid ${selectedGroup === g.id ? "#C8FF00" : "#2A2A2A"}`,
                      background: selectedGroup === g.id ? "rgba(200,255,0,0.08)" : "transparent",
                      color: selectedGroup === g.id ? "#C8FF00" : "#666",
                    }}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          )}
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

      {/* Propose modal */}
      {proposeModal && (
        <Modal title="PROPOSE TO GROUP" onClose={() => { setProposeModal(null); setSelectedGroup(""); }}>
          <p className="font-mono text-sm mb-5" style={{ color: "#888" }}>
            {proposeModal.title}
          </p>
          <div className="flex flex-col gap-2 mb-5">
            {myGroups.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGroup(g.id)}
                className="px-4 py-3 rounded-lg text-left transition-all"
                style={{
                  border: `2px solid ${selectedGroup === g.id ? "#C8FF00" : "#2A2A2A"}`,
                  background: selectedGroup === g.id ? "rgba(200,255,0,0.06)" : "transparent",
                  color: selectedGroup === g.id ? "#C8FF00" : "#E8E8E8",
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: 13,
                }}
              >
                {g.name}
                <span className="text-xs ml-2" style={{ color: "#555" }}>
                  · {g.memberIds.length} members
                </span>
              </button>
            ))}
          </div>
          <button
            onClick={handlePropose}
            disabled={!selectedGroup}
            className="w-full py-3 rounded-lg transition-all"
            style={{
              background: selectedGroup ? "#C8FF00" : "#1E1E1E",
              color: selectedGroup ? "#0A0A0A" : "#444",
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: 20,
              letterSpacing: 3,
            }}
          >
            SEND PROPOSAL
          </button>
        </Modal>
      )}
    </div>
  );
}
