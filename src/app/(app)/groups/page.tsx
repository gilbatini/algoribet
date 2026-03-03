"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { MARKETS, USERS, getMarketById, getUserById, ME_ID } from "@/lib/data";
import Avatar from "@/components/ui/Avatar";
import StatusBadge from "@/components/ui/StatusBadge";
import OddsBar from "@/components/ui/OddsBar";
import Modal from "@/components/ui/Modal";

type Tab = "proposals" | "active" | "resolved";

export default function GroupsPage() {
  const groups = useStore((s) => s.groups);
  const proposals = useStore((s) => s.proposals);
  const bets = useStore((s) => s.bets);
  const comments = useStore((s) => s.comments);
  const vote = useStore((s) => s.vote);
  const addComment = useStore((s) => s.addComment);
  const joinGroup = useStore((s) => s.joinGroup);

  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("proposals");
  const [commentText, setCommentText] = useState("");
  const [showJoin, setShowJoin] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState("");

  const myGroups = groups.filter((g) => g.memberIds.includes(ME_ID));
  const activeGroup = activeGroupId ? groups.find((g) => g.id === activeGroupId) : null;

  const groupProposals = proposals.filter((p) => p.groupId === activeGroupId);
  const pendingProposals = groupProposals.filter((p) => p.status === "pending");
  const groupBets = bets.filter((b) => b.groupId === activeGroupId);
  const activeBets = groupBets.filter((b) => b.status === "pending");
  const resolvedBets = groupBets.filter((b) => b.status !== "pending");
  const groupComments = comments.filter((c) => c.groupId === activeGroupId);

  const handleJoin = () => {
    const success = joinGroup(joinCode.toUpperCase());
    if (success) {
      setShowJoin(false);
      setJoinCode("");
      setJoinError("");
    } else {
      setJoinError("Invalid code. Try: ALG7X2 or POL4K9");
    }
  };

  const handleComment = (marketId: string) => {
    if (!commentText.trim() || !activeGroupId) return;
    addComment(marketId, activeGroupId, commentText.trim());
    setCommentText("");
  };

  if (activeGroup) {
    const admin = getUserById(activeGroup.adminId);
    const members = activeGroup.memberIds.map((id) => getUserById(id)).filter(Boolean);

    return (
      <div>
        <button
          onClick={() => setActiveGroupId(null)}
          className="font-mono text-xs mb-4 flex items-center gap-1 transition-colors"
          style={{ color: "#555" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C8FF00")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#555")}
        >
          ← BACK TO GROUPS
        </button>

        <div className="rounded-xl p-4 mb-5" style={{ background: "#141414", border: "1px solid #2A2A2A" }}>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl tracking-widest" style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}>
                {activeGroup.name}
              </h1>
              <p className="font-mono text-[10px] mt-1" style={{ color: "#555" }}>
                Code: <span style={{ color: "#C8FF00" }}>{activeGroup.code}</span> · Admin:{" "}
                <span style={{ color: "#888" }}>{admin?.name}</span>
              </p>
            </div>
            <div className="flex -space-x-1.5">
              {members.slice(0, 5).map((m) => m && <div key={m.id} title={m.name}><Avatar initials={m.initials} size={26} /></div>)}
              {members.length > 5 && (
                <div className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-[9px]" style={{ background: "#2A2A2A", color: "#666" }}>
                  +{members.length - 5}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-5 p-1 rounded-lg" style={{ background: "#0F0F0F" }}>
          {(["proposals", "active", "resolved"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2 rounded-md font-mono text-[10px] tracking-widest uppercase transition-all"
              style={{ background: tab === t ? "#C8FF00" : "transparent", color: tab === t ? "#0A0A0A" : "#555" }}
            >
              {t}
              {t === "proposals" && pendingProposals.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[8px]"
                  style={{ background: tab === t ? "#0A0A0A" : "#C8FF00", color: tab === t ? "#C8FF00" : "#0A0A0A" }}>
                  {pendingProposals.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Proposals */}
        {tab === "proposals" && (
          <div className="flex flex-col gap-4">
            {groupProposals.length === 0 && (
              <div className="text-center py-16">
                <p className="font-mono text-sm" style={{ color: "#555" }}>No proposals yet.</p>
              </div>
            )}
            {groupProposals.map((prop) => {
              const market = getMarketById(prop.marketId);
              if (!market) return null;
              const proposer = getUserById(prop.proposedBy);
              const approvals = prop.votes.filter((v) => v.vote === "approve").length;
              const rejections = prop.votes.filter((v) => v.vote === "reject").length;
              const myVote = prop.votes.find((v) => v.userId === ME_ID);
              const threshold = Math.ceil(activeGroup.memberIds.length / 2);

              return (
                <div key={prop.id} className="rounded-xl p-4" style={{ background: "#141414", border: "1px solid #2A2A2A" }}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="font-mono text-sm flex-1" style={{ color: "#E8E8E8" }}>{market.title}</p>
                    <StatusBadge status={prop.status} />
                  </div>
                  <p className="font-mono text-[10px] mb-3" style={{ color: "#555" }}>
                    By <span style={{ color: "#888" }}>{proposer?.name}</span> · needs {threshold} votes
                  </p>
                  <div className="flex gap-2 mb-3">
                    <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ color: "#4ADE80", background: "rgba(74,222,128,0.1)" }}>✓ {approvals}</span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ color: "#F87171", background: "rgba(248,113,113,0.1)" }}>✗ {rejections}</span>
                  </div>
                  {prop.status === "pending" && !myVote && (
                    <div className="flex gap-2">
                      <button onClick={() => vote(prop.id, "approve")}
                        className="flex-1 py-2 rounded-lg font-mono text-xs tracking-wider transition-all"
                        style={{ background: "rgba(74,222,128,0.1)", color: "#4ADE80", border: "1px solid rgba(74,222,128,0.3)" }}>
                        APPROVE
                      </button>
                      <button onClick={() => vote(prop.id, "reject")}
                        className="flex-1 py-2 rounded-lg font-mono text-xs tracking-wider transition-all"
                        style={{ background: "rgba(248,113,113,0.1)", color: "#F87171", border: "1px solid rgba(248,113,113,0.3)" }}>
                        REJECT
                      </button>
                    </div>
                  )}
                  {myVote && (
                    <p className="font-mono text-[10px]" style={{ color: "#555" }}>
                      Your vote: <span style={{ color: myVote.vote === "approve" ? "#4ADE80" : "#F87171" }}>{myVote.vote.toUpperCase()}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Active bets */}
        {tab === "active" && (
          <div className="flex flex-col gap-4">
            {activeBets.length === 0 && (
              <div className="text-center py-16">
                <p className="font-mono text-sm" style={{ color: "#555" }}>No active bets in this group.</p>
              </div>
            )}
            {activeBets.map((bet) => {
              const market = getMarketById(bet.marketId);
              if (!market) return null;
              const betComments = groupComments.filter((c) => c.marketId === market.id);
              const allPicks = market.picks.filter((p) => activeGroup.memberIds.includes(p.userId));

              return (
                <div key={bet.id} className="rounded-xl p-4" style={{ background: "#141414", border: "1px solid #2A2A2A" }}>
                  <p className="font-mono text-sm mb-3" style={{ color: "#E8E8E8" }}>{market.title}</p>
                  <OddsBar yes={market.yes} no={market.no} />
                  {allPicks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {allPicks.map((pick) => {
                        const u = getUserById(pick.userId);
                        if (!u) return null;
                        return (
                          <span key={pick.userId} className="font-mono text-[10px] px-2 py-0.5 rounded"
                            style={{ color: pick.side === "YES" ? "#C8FF00" : "#F87171", background: pick.side === "YES" ? "rgba(200,255,0,0.08)" : "rgba(248,113,113,0.08)" }}>
                            {u.name}: {pick.side}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  {betComments.length > 0 && (
                    <div className="mt-4 flex flex-col gap-2">
                      {betComments.map((c) => {
                        const author = getUserById(c.authorId);
                        return (
                          <div key={c.id} className="flex gap-2 items-start">
                            <Avatar initials={author?.initials ?? "?"} size={22} />
                            <div>
                              <span className="font-mono text-[10px] mr-1" style={{ color: "#C8FF00" }}>{author?.name}</span>
                              <span className="font-mono text-[10px]" style={{ color: "#444" }}>{c.time}</span>
                              <p className="font-mono text-xs mt-0.5" style={{ color: "#888" }}>{c.text}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <div className="flex gap-2 mt-3">
                    <input type="text" value={commentText} onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleComment(market.id)}
                      placeholder="Trash talk..." className="flex-1 px-3 py-2 rounded-lg font-mono text-xs"
                      style={{ background: "#0F0F0F", border: "1px solid #2A2A2A", color: "#E8E8E8" }} />
                    <button onClick={() => handleComment(market.id)} className="px-3 py-2 rounded-lg font-mono text-xs"
                      style={{ background: "#C8FF00", color: "#0A0A0A" }}>SEND</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Resolved */}
        {tab === "resolved" && (
          <div className="flex flex-col gap-3">
            {resolvedBets.length === 0 && (
              <div className="text-center py-16">
                <p className="font-mono text-sm" style={{ color: "#555" }}>No resolved bets yet.</p>
              </div>
            )}
            {resolvedBets.map((bet) => {
              const market = getMarketById(bet.marketId);
              const bettor = getUserById(bet.userId);
              if (!market) return null;
              return (
                <div key={bet.id} className="rounded-xl px-4 py-3 flex items-center gap-3"
                  style={{ background: "#141414", border: "1px solid #2A2A2A" }}>
                  <Avatar initials={bettor?.initials ?? "?"} size={28} />
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs truncate" style={{ color: "#888" }}>{market.title}</p>
                    <span className="font-mono text-[10px]" style={{ color: "#555" }}>{bettor?.name} · {bet.side}</span>
                  </div>
                  <StatusBadge status={bet.status} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Group list
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl tracking-widest" style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}>MY GROUPS</h1>
          <p className="font-mono text-xs mt-0.5" style={{ color: "#555" }}>{myGroups.length} groups</p>
        </div>
        <button onClick={() => setShowJoin(true)} className="font-mono text-xs px-3 py-2 rounded-lg transition-all"
          style={{ border: "1px solid #2A2A2A", color: "#888", background: "transparent" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8FF00"; (e.currentTarget as HTMLElement).style.borderColor = "#C8FF00"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#888"; (e.currentTarget as HTMLElement).style.borderColor = "#2A2A2A"; }}>
          + JOIN
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {myGroups.map((group, i) => {
          const groupProps = proposals.filter((p) => p.groupId === group.id && p.status === "pending");
          const members = group.memberIds.map((id) => getUserById(id)).filter(Boolean);
          const admin = getUserById(group.adminId);
          return (
            <button key={group.id} onClick={() => { setActiveGroupId(group.id); setTab("proposals"); }}
              className="rounded-xl p-4 text-left w-full fade-up"
              style={{ background: "#141414", border: "1px solid #2A2A2A", animationDelay: `${i * 0.07}s` }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "#3A3A3A")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "#2A2A2A")}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl tracking-wider mb-0.5" style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#E8E8E8" }}>{group.name}</h3>
                  <p className="font-mono text-[10px]" style={{ color: "#555" }}>
                    Code: <span style={{ color: "#C8FF00" }}>{group.code}</span> · Admin: {admin?.name}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {groupProps.length > 0 && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(200,255,0,0.15)", color: "#C8FF00" }}>
                      {groupProps.length} pending
                    </span>
                  )}
                  <span className="font-mono text-xs" style={{ color: "#444" }}>→</span>
                </div>
              </div>
              <div className="flex -space-x-1.5 mt-3">
                {members.slice(0, 6).map((m) => m && <div key={m.id} title={m.name}><Avatar initials={m.initials} size={24} /></div>)}
                {members.length > 6 && (
                  <div className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-[8px]" style={{ background: "#2A2A2A", color: "#666" }}>+{members.length - 6}</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showJoin && (
        <Modal title="JOIN A GROUP" onClose={() => { setShowJoin(false); setJoinCode(""); setJoinError(""); }}>
          <p className="font-mono text-xs mb-4" style={{ color: "#555" }}>Enter the 6-character code from your group admin.</p>
          <input type="text" value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            placeholder="ALG7X2" maxLength={6}
            className="w-full px-3 py-3 rounded-lg font-mono text-lg tracking-widest text-center mb-3"
            style={{ background: "#0F0F0F", border: "1px solid #2A2A2A", color: "#C8FF00" }} />
          {joinError && <p className="font-mono text-[10px] mb-3" style={{ color: "#F87171" }}>{joinError}</p>}
          <button onClick={handleJoin} className="w-full py-3 rounded-lg transition-all"
            style={{ background: joinCode.length === 6 ? "#C8FF00" : "#1E1E1E", color: joinCode.length === 6 ? "#0A0A0A" : "#444", fontFamily: "var(--font-bebas), Impact, sans-serif", fontSize: 20, letterSpacing: 3 }}>
            JOIN GROUP
          </button>
        </Modal>
      )}
    </div>
  );
}
