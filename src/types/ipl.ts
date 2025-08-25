// Team interface
export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
  color?: string;
}

// Match interface
export interface Match {
  id: string;
  matchNumber: number;
  title: string;
  team1: Team;
  team2: Team;
  venue: string;
  date: string;
  time: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string;
  winner?: Team;
  liveData?: LiveMatchData;
}

// Live match data interface
export interface LiveMatchData {
  currentOver: string;
  battingTeam: Team;
  bowlingTeam: Team;
  score: string;
  wickets: number;
  overs: number;
  requiredRuns?: number;
  requiredBalls?: number;
  currentBatsmen: Batsman[];
  currentBowler: Bowler;
  recentOvers: string[];
}

// Batsman interface
export interface Batsman {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOnStrike: boolean;
}

// Bowler interface
export interface Bowler {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

// Points table entry interface
export interface PointsTableEntry {
  position: number;
  team: Team;
  matchesPlayed: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  points: number;
  netRunRate: number;
  form: string[]; // Array of recent match results: 'W', 'L', 'T', 'NR'
}

// Schedule interface
export interface Schedule {
  matches: Match[];
  lastUpdated: string;
}

// Points table interface
export interface PointsTable {
  entries: PointsTableEntry[];
  lastUpdated: string;
}

// API Response interfaces
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  lastUpdated: string;
}

// Dashboard data interface
export interface DashboardData {
  liveMatch?: Match;
  upcomingMatches: Match[];
  pointsTable: PointsTable;
  recentMatches: Match[];
  lastUpdated: string;
}

// Scraping result interface
export interface ScrapingResult {
  success: boolean;
  data?: any;
  error?: string;
  timestamp: string;
}