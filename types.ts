export interface PlayerStat {
  name: string;
  stat1: string; // OPS for batters, WHIP for pitchers
  stat2: string; // RBI for batters, K for pitchers
  position: 'P' | 'B'; // Pitcher or Batter
}

export interface GameResult {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  winner: string;
  topBatters: PlayerStat[];
  topPitchers: PlayerStat[];
  summary: string;
}

export interface AttendedGame {
  id: string;
  date: string; // YYYY-MM-DD
  userTeam: string; // The team the user went to watch (or just one of the teams)
  location?: string; // Stadium name
  result?: GameResult;
  isLoading?: boolean;
}

export interface Team {
  id: string;
  name: string;
  league: 'Pacific' | 'Central';
  color: string;
  shortName: string;
}

export interface FanProfile {
  favoriteTeams: string[]; // Team IDs
}