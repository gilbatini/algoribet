export interface User {
  id: string;
  name: string;
  initials: string;
  accuracy: number;
  wins: number;
  losses: number;
  rank: number;
  badges: string[];
  team?: string;
}

export interface Market {
  id: string;
  category: "soccer" | "politics";
  title: string;
  yes: number;
  no: number;
  volume: string;
  closes: string;
  resolved: boolean;
  picks: { userId: string; side: "YES" | "NO" }[];
}

export interface Group {
  id: string;
  name: string;
  code: string;
  adminId: string;
  memberIds: string[];
}

export interface Bet {
  id: string;
  marketId: string;
  groupId: string;
  userId: string;
  side: "YES" | "NO";
  status: "pending" | "won" | "lost";
}

export interface Proposal {
  id: string;
  groupId: string;
  marketId: string;
  proposedBy: string;
  votes: { userId: string; vote: "approve" | "reject" }[];
  status: "pending" | "approved" | "rejected";
}

export interface Comment {
  id: string;
  marketId: string;
  groupId: string;
  authorId: string;
  text: string;
  time: string;
}

export const ME_ID = "u_gilbert";

export const USERS: User[] = [
  { id: "u_gilbert", name: "Gilbert", initials: "GB", accuracy: 63, wins: 5, losses: 3, rank: 4, badges: [], team: "Manchester City, Barcelona" },
  { id: "u_ivan", name: "Ivan", initials: "IV", accuracy: 71, wins: 24, losses: 10, rank: 1, badges: ["👑"], team: "Everton" },
  { id: "u_shimex", name: "Shimex", initials: "SH", accuracy: 68, wins: 20, losses: 9, rank: 2, badges: [], team: "All teams / neutral" },
  { id: "u_saz", name: "Saz", initials: "SZ", accuracy: 65, wins: 18, losses: 10, rank: 3, badges: [], team: "Real Madrid" },
  { id: "u_kenneth", name: "Kenneth", initials: "KN", accuracy: 60, wins: 15, losses: 10, rank: 5, badges: [], team: "Arsenal" },
  { id: "u_henry", name: "Henry", initials: "HN", accuracy: 58, wins: 14, losses: 10, rank: 6, badges: [], team: "Manchester United" },
  { id: "u_biggie", name: "Biggie", initials: "BG", accuracy: 56, wins: 12, losses: 9, rank: 7, badges: [], team: "Arsenal" },
  { id: "u_musa", name: "Musa", initials: "MS", accuracy: 55, wins: 10, losses: 8, rank: 8, badges: [], team: "Chelsea" },
  { id: "u_robert", name: "Robert", initials: "RB", accuracy: 50, wins: 8, losses: 8, rank: 9, badges: ["📅"], team: "Arsenal" },
  { id: "u_collin", name: "Collin", initials: "CL", accuracy: 48, wins: 7, losses: 8, rank: 10, badges: [], team: "Manchester United" },
  { id: "u_dan", name: "Dan", initials: "DN", accuracy: 45, wins: 6, losses: 7, rank: 11, badges: [], team: "Arsenal" },
  { id: "u_roni", name: "Roni", initials: "RN", accuracy: 43, wins: 5, losses: 7, rank: 12, badges: [], team: "Manchester United" },
];

export const GROUPS: Group[] = [
  {
    id: "g1",
    name: "The Footy Crew",
    code: "ALG7X2",
    adminId: "u_ivan",
    memberIds: ["u_ivan", "u_shimex", "u_saz", "u_kenneth", "u_henry", "u_gilbert"],
  },
  {
    id: "g2",
    name: "Political Animals",
    code: "POL4K9",
    adminId: "u_biggie",
    memberIds: ["u_biggie", "u_musa", "u_robert", "u_collin", "u_dan", "u_roni", "u_gilbert"],
  },
];

export const MARKETS: Market[] = [
  {
    id: "m1",
    category: "soccer",
    title: "Will Real Madrid win the 2025 Champions League?",
    yes: 62,
    no: 38,
    volume: "2.4M",
    closes: "May 31",
    resolved: false,
    picks: [
      { userId: "u_saz", side: "YES" },
      { userId: "u_gilbert", side: "NO" },
      { userId: "u_ivan", side: "NO" },
      { userId: "u_shimex", side: "YES" },
      { userId: "u_henry", side: "NO" },
    ],
  },
  {
    id: "m2",
    category: "soccer",
    title: "Will Manchester City finish top of the Premier League?",
    yes: 45,
    no: 55,
    volume: "1.8M",
    closes: "May 20",
    resolved: false,
    picks: [
      { userId: "u_gilbert", side: "YES" },
      { userId: "u_henry", side: "NO" },
      { userId: "u_kenneth", side: "NO" },
      { userId: "u_ivan", side: "NO" },
    ],
  },
  {
    id: "m3",
    category: "soccer",
    title: "Will Arsenal win the Premier League 2024/25?",
    yes: 31,
    no: 69,
    volume: "1.2M",
    closes: "May 20",
    resolved: false,
    picks: [
      { userId: "u_kenneth", side: "YES" },
      { userId: "u_robert", side: "YES" },
      { userId: "u_biggie", side: "YES" },
      { userId: "u_dan", side: "YES" },
      { userId: "u_gilbert", side: "NO" },
      { userId: "u_saz", side: "NO" },
    ],
  },
  {
    id: "m4",
    category: "soccer",
    title: "Will Brazil qualify for the 2026 World Cup?",
    yes: 88,
    no: 12,
    volume: "980K",
    closes: "Nov 15",
    resolved: false,
    picks: [
      { userId: "u_gilbert", side: "YES" },
      { userId: "u_ivan", side: "YES" },
      { userId: "u_shimex", side: "YES" },
      { userId: "u_saz", side: "YES" },
      { userId: "u_kenneth", side: "YES" },
      { userId: "u_henry", side: "YES" },
    ],
  },
  {
    id: "m5",
    category: "soccer",
    title: "Will Mbappé win the 2025 Ballon d'Or?",
    yes: 41,
    no: 59,
    volume: "750K",
    closes: "Oct 20",
    resolved: false,
    picks: [
      { userId: "u_saz", side: "YES" },
      { userId: "u_ivan", side: "NO" },
      { userId: "u_shimex", side: "NO" },
      { userId: "u_gilbert", side: "NO" },
    ],
  },
  {
    id: "m6",
    category: "soccer",
    title: "Will Barcelona win La Liga 2024/25?",
    yes: 57,
    no: 43,
    volume: "1.1M",
    closes: "May 25",
    resolved: false,
    picks: [
      { userId: "u_gilbert", side: "YES" },
      { userId: "u_saz", side: "NO" },
      { userId: "u_shimex", side: "YES" },
      { userId: "u_ivan", side: "YES" },
    ],
  },
  {
    id: "m7",
    category: "politics",
    title: "Will there be a US recession in 2025?",
    yes: 38,
    no: 62,
    volume: "5.2M",
    closes: "Dec 31",
    resolved: false,
    picks: [
      { userId: "u_biggie", side: "YES" },
      { userId: "u_musa", side: "NO" },
      { userId: "u_robert", side: "NO" },
      { userId: "u_gilbert", side: "NO" },
    ],
  },
  {
    id: "m8",
    category: "politics",
    title: "Will Emmanuel Macron resign as French President?",
    yes: 18,
    no: 82,
    volume: "1.3M",
    closes: "Dec 31",
    resolved: false,
    picks: [
      { userId: "u_collin", side: "YES" },
      { userId: "u_dan", side: "NO" },
      { userId: "u_roni", side: "NO" },
    ],
  },
  {
    id: "m9",
    category: "politics",
    title: "Will Bitcoin reach $150,000 by end of 2025?",
    yes: 44,
    no: 56,
    volume: "8.7M",
    closes: "Dec 31",
    resolved: false,
    picks: [
      { userId: "u_gilbert", side: "YES" },
      { userId: "u_biggie", side: "YES" },
      { userId: "u_musa", side: "NO" },
      { userId: "u_shimex", side: "YES" },
    ],
  },
  {
    id: "m10",
    category: "politics",
    title: "Will the UK call a general election before 2026?",
    yes: 22,
    no: 78,
    volume: "890K",
    closes: "Dec 31",
    resolved: false,
    picks: [
      { userId: "u_robert", side: "NO" },
      { userId: "u_collin", side: "NO" },
      { userId: "u_dan", side: "YES" },
    ],
  },
];

export const INIT_BETS: Bet[] = [
  { id: "b1", marketId: "m1", groupId: "g1", userId: ME_ID, side: "NO", status: "pending" },
  { id: "b2", marketId: "m2", groupId: "g1", userId: ME_ID, side: "YES", status: "pending" },
  { id: "b3", marketId: "m6", groupId: "g1", userId: ME_ID, side: "YES", status: "pending" },
  { id: "b4", marketId: "m9", groupId: "g2", userId: ME_ID, side: "YES", status: "pending" },
  { id: "b5", marketId: "m7", groupId: "g2", userId: ME_ID, side: "NO", status: "won" },
  { id: "b6", marketId: "m3", groupId: "g1", userId: ME_ID, side: "NO", status: "won" },
  { id: "b7", marketId: "m5", groupId: "g1", userId: ME_ID, side: "NO", status: "lost" },
];

export const INIT_PROPOSALS: Proposal[] = [
  {
    id: "p1",
    groupId: "g1",
    marketId: "m4",
    proposedBy: "u_ivan",
    votes: [
      { userId: "u_ivan", vote: "approve" },
      { userId: "u_shimex", vote: "approve" },
    ],
    status: "pending",
  },
  {
    id: "p2",
    groupId: "g1",
    marketId: "m5",
    proposedBy: "u_saz",
    votes: [
      { userId: "u_saz", vote: "approve" },
      { userId: "u_henry", vote: "reject" },
    ],
    status: "pending",
  },
  {
    id: "p3",
    groupId: "g2",
    marketId: "m10",
    proposedBy: "u_biggie",
    votes: [
      { userId: "u_biggie", vote: "approve" },
      { userId: "u_musa", vote: "approve" },
      { userId: "u_robert", vote: "approve" },
    ],
    status: "approved",
  },
];

export const INIT_COMMENTS: Comment[] = [
  {
    id: "c1",
    marketId: "m1",
    groupId: "g1",
    authorId: "u_ivan",
    text: "Real Madrid always bottle it in the knockouts 😂 easy NO",
    time: "2h ago",
  },
  {
    id: "c2",
    marketId: "m1",
    groupId: "g1",
    authorId: "u_saz",
    text: "Ivan you actually picked NO against Real Madrid? Bold 💀",
    time: "1h ago",
  },
  {
    id: "c3",
    marketId: "m2",
    groupId: "g1",
    authorId: "u_henry",
    text: "City ain't the same without Haaland fit. They're cooked 🧟",
    time: "3h ago",
  },
  {
    id: "c4",
    marketId: "m2",
    groupId: "g1",
    authorId: "u_gilbert",
    text: "Henry is copium. City are still the best team in the league 🏆",
    time: "2h ago",
  },
];

export function getUserById(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

export function getMarketById(id: string): Market | undefined {
  return MARKETS.find((m) => m.id === id);
}

export function getGroupById(id: string): Group | undefined {
  return GROUPS.find((g) => g.id === id);
}

export function getUserGroups(userId: string): Group[] {
  return GROUPS.filter((g) => g.memberIds.includes(userId));
}
