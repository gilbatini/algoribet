"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Bet,
  Comment,
  Group,
  GROUPS,
  INIT_BETS,
  INIT_COMMENTS,
  INIT_PROPOSALS,
  ME_ID,
  MARKETS,
  Proposal,
  getUserById,
  getMarketById,
} from "@/lib/data";

interface StoreState {
  loggedIn: boolean;
  bets: Bet[];
  proposals: Proposal[];
  comments: Comment[];
  groups: Group[];
  notifications: number;

  login: () => void;
  logout: () => void;

  placeBet: (marketId: string, groupId: string, side: "YES" | "NO") => void;
  propose: (marketId: string, groupId: string) => void;
  vote: (proposalId: string, vote: "approve" | "reject") => void;
  addComment: (marketId: string, groupId: string, text: string) => void;
  joinGroup: (code: string) => boolean;
  clearNotification: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      loggedIn: false,
      bets: INIT_BETS,
      proposals: INIT_PROPOSALS,
      comments: INIT_COMMENTS,
      groups: GROUPS,
      notifications: 2,

      login: () => set({ loggedIn: true }),
      logout: () => set({ loggedIn: false }),

      placeBet: (marketId, groupId, side) => {
        const existing = get().bets.find(
          (b) => b.marketId === marketId && b.userId === ME_ID && b.groupId === groupId
        );
        if (existing) return;
        const newBet: Bet = {
          id: `b_${Date.now()}`,
          marketId,
          groupId,
          userId: ME_ID,
          side,
          status: "pending",
        };
        set((s) => ({ bets: [...s.bets, newBet] }));
      },

      propose: (marketId, groupId) => {
        const existing = get().proposals.find(
          (p) => p.marketId === marketId && p.groupId === groupId
        );
        if (existing) return;
        const newProp: Proposal = {
          id: `p_${Date.now()}`,
          groupId,
          marketId,
          proposedBy: ME_ID,
          votes: [{ userId: ME_ID, vote: "approve" }],
          status: "pending",
        };
        set((s) => ({ proposals: [...s.proposals, newProp] }));
      },

      vote: (proposalId, vote) => {
        set((s) => ({
          proposals: s.proposals.map((p) => {
            if (p.id !== proposalId) return p;
            const alreadyVoted = p.votes.find((v) => v.userId === ME_ID);
            if (alreadyVoted) return p;
            const newVotes = [...p.votes, { userId: ME_ID, vote }];
            const group = s.groups.find((g) => g.id === p.groupId);
            const memberCount = group?.memberIds.length ?? 5;
            const threshold = Math.ceil(memberCount / 2);
            const approvals = newVotes.filter((v) => v.vote === "approve").length;
            const rejections = newVotes.filter((v) => v.vote === "reject").length;
            const newStatus =
              approvals >= threshold
                ? "approved"
                : rejections >= threshold
                ? "rejected"
                : "pending";
            return { ...p, votes: newVotes, status: newStatus };
          }),
        }));
      },

      addComment: (marketId, groupId, text) => {
        const newComment: Comment = {
          id: `c_${Date.now()}`,
          marketId,
          groupId,
          authorId: ME_ID,
          text,
          time: "just now",
        };
        set((s) => ({ comments: [...s.comments, newComment] }));
      },

      joinGroup: (code) => {
        const group = GROUPS.find((g) => g.code === code);
        if (!group) return false;
        set((s) => ({
          groups: s.groups.map((g) =>
            g.id === group.id && !g.memberIds.includes(ME_ID)
              ? { ...g, memberIds: [...g.memberIds, ME_ID] }
              : g
          ),
        }));
        return true;
      },

      clearNotification: () => set({ notifications: 0 }),
    }),
    {
      name: "algoribet-store",
      partialize: (s) => ({
        loggedIn: s.loggedIn,
        bets: s.bets,
        proposals: s.proposals,
        comments: s.comments,
        groups: s.groups,
        notifications: s.notifications,
      }),
    }
  )
);
