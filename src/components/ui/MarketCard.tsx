"use client";

import { Market, Bet, Group } from "@/lib/data";
import OddsBar from "./OddsBar";
import CategoryTag from "./CategoryTag";

interface MarketCardProps {
  market: Market;
  userBet?: Bet;
  userGroups?: Group[];
  onBet?: (market: Market) => void;
  onPropose?: (market: Market) => void;
  showPicks?: boolean;
  compact?: boolean;
}

export default function MarketCard({
  market,
  userBet,
  userGroups = [],
  onBet,
  onPropose,
  showPicks = false,
  compact = false,
}: MarketCardProps) {
  return (
    <div
      className="rounded-xl p-4 transition-colors group cursor-default"
      style={{
        background: "#141414",
        border: "1px solid #2A2A2A",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.borderColor = "#3A3A3A")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.borderColor = "#2A2A2A")
      }
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <CategoryTag category={market.category} />
          <p
            className="font-mono text-sm mt-2 leading-snug"
            style={{ color: "#E8E8E8" }}
          >
            {market.title}
          </p>
        </div>
        {userBet && (
          <span
            className="shrink-0 font-mono text-[10px] tracking-wider px-2 py-0.5 rounded"
            style={{
              color: userBet.side === "YES" ? "#C8FF00" : "#F87171",
              background:
                userBet.side === "YES"
                  ? "rgba(200,255,0,0.1)"
                  : "rgba(248,113,113,0.1)",
            }}
          >
            YOUR BET: {userBet.side}
          </span>
        )}
      </div>

      <OddsBar yes={market.yes} no={market.no} />

      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-4">
          <span className="font-mono text-[10px]" style={{ color: "#555" }}>
            Vol: <span style={{ color: "#888" }}>{market.volume}</span>
          </span>
          <span className="font-mono text-[10px]" style={{ color: "#555" }}>
            Closes: <span style={{ color: "#888" }}>{market.closes}</span>
          </span>
        </div>

        {!compact && (onBet || onPropose) && (
          <div className="flex gap-2">
            {onPropose && userGroups.length > 0 && (
              <button
                onClick={() => onPropose(market)}
                className="font-mono text-[10px] px-2.5 py-1 rounded transition-all"
                style={{
                  color: "#888",
                  border: "1px solid #2A2A2A",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#C8FF00";
                  (e.currentTarget as HTMLElement).style.borderColor = "#C8FF00";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#888";
                  (e.currentTarget as HTMLElement).style.borderColor = "#2A2A2A";
                }}
              >
                PROPOSE
              </button>
            )}
            {onBet && !userBet && (
              <button
                onClick={() => onBet(market)}
                className="font-mono text-[10px] px-3 py-1 rounded transition-all"
                style={{
                  color: "#0A0A0A",
                  background: "#C8FF00",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#a8d800")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#C8FF00")
                }
              >
                BET
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
