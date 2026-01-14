import { Team } from './types';

export const NPB_TEAMS: Team[] = [
  // Pacific League
  { id: 'hawks', name: 'Fukuoka SoftBank Hawks', shortName: 'Hawks', league: 'Pacific', color: '#FCC800' },
  { id: 'buffaloes', name: 'Orix Buffaloes', shortName: 'Buffaloes', league: 'Pacific', color: '#B19441' },
  { id: 'lions', name: 'Saitama Seibu Lions', shortName: 'Lions', league: 'Pacific', color: '#1F366A' },
  { id: 'eagles', name: 'Tohoku Rakuten Golden Eagles', shortName: 'Eagles', league: 'Pacific', color: '#860010' },
  { id: 'marines', name: 'Chiba Lotte Marines', shortName: 'Marines', league: 'Pacific', color: '#000000' },
  { id: 'fighters', name: 'Hokkaido Nippon-Ham Fighters', shortName: 'Fighters', league: 'Pacific', color: '#006298' },
  // Central League
  { id: 'tigers', name: 'Hanshin Tigers', shortName: 'Tigers', league: 'Central', color: '#FFE100' },
  { id: 'carp', name: 'Hiroshima Toyo Carp', shortName: 'Carp', league: 'Central', color: '#FF0000' },
  { id: 'baystars', name: 'Yokohama DeNA BayStars', shortName: 'BayStars', league: 'Central', color: '#0055A5' },
  { id: 'giants', name: 'Yomiuri Giants', shortName: 'Giants', league: 'Central', color: '#F97709' },
  { id: 'swallows', name: 'Tokyo Yakult Swallows', shortName: 'Swallows', league: 'Central', color: '#96C825' },
  { id: 'dragons', name: 'Chunichi Dragons', shortName: 'Dragons', league: 'Central', color: '#002569' },
];

export const TEAM_STADIUMS: Record<string, string> = {
  'hawks': 'Mizuho PayPay Dome',
  'buffaloes': 'Kyocera Dome Osaka',
  'lions': 'Belluna Dome',
  'eagles': 'Rakuten Mobile Park',
  'marines': 'ZOZO Marine Stadium',
  'fighters': 'Es Con Field Hokkaido',
  'tigers': 'Koshien Stadium',
  'carp': 'Mazda Zoom-Zoom Stadium',
  'baystars': 'Yokohama Stadium',
  'giants': 'Tokyo Dome',
  'swallows': 'Meiji Jingu Stadium',
  'dragons': 'Vantelin Dome Nagoya'
};

export const MOCK_LOADING_PHRASES = [
  "Scouting the opposition...",
  "Warming up in the bullpen...",
  "Checking the replay...",
  "Updating the scoreboard...",
  "Calculating sabermetrics..."
];