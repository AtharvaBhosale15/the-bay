export type TabType =
  | 'home'
  | 'about'
  | 'teams'
  | 'players'
  | 'fixtures'
  | 'sponsors'
  | 'fundraising'
  | 'membership'
  | 'shop'
  | 'news'
  | 'gallery'
  | 'social'
  | 'contact'
  | 'admin';

export type PlayerRole = 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket Keeper';

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  battingStyle: string;
  bowlingStyle: string;
  jerseyNumber: number;
  matches: number;
  runs: number;
  battingAvg: number;
  strikeRate: number;
  highestScore: string;
  wickets: number;
  bowlingAvg: number;
  economy: number;
  bestBowling: string;
  hundreds: number;
  fifties: number;
  fiveWickets: number;
  bio: string;
  achievements: string[];
  photoUrl: string;
  sponsorName?: string;
  sponsorLogo?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
  isCaptain?: boolean;
  isFeatured?: boolean;
}

export interface Team {
  id: string;
  name: string;
  category: string;
  captain: string;
  coach: string;
  manager: string;
  description: string;
  image: string;
  achievements: string[];
}

export interface SquadMember {
  id: string;
  name: string;
  role: string;
  battingStyle: string;
  bowlingStyle: string;
  jerseyNumber: number;
  seasonStats: string;
  photoUrl: string;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
  isWicketkeeper?: boolean;
  is12thMan?: boolean;
}

export interface MatchPreview {
  headline: string;
  writeUp: string;
  pitchReport: string;
  keyMatchup: string;
  headToHead: string;
  formGuideBopisc: string[];
  formGuideOpponent: string[];
  squad: SquadMember[];
}

export interface Fixture {
  id: string;
  date: string;
  time: string;
  venue: string;
  opponent: string;
  opponentLogo?: string;
  format: '50-Overs Premier' | 'T20 Premier' | 'Two-Day Premier' | 'Junior Cup';
  status: 'Upcoming' | 'Live' | 'Completed';
  bopiscScore?: string;
  opponentScore?: string;
  resultSummary?: string;
  manOfMatch?: string;
  topPerformers?: string;
  preview?: MatchPreview;
}

export interface StandingsEntry {
  rank: number;
  team: string;
  played: number;
  won: number;
  lost: number;
  tied: number;
  points: number;
  nrr: string;
}

export interface SponsorPackage {
  id: string;
  name: string;
  price: number;
  colorTheme: string;
  tagline: string;
  description: string;
  features: string[];
  jerseyBranding: string;
  groundSignage: string;
  vipPasses: number;
  isPopular?: boolean;
}

export interface DonationTier {
  id: string;
  name: string;
  amount: number;
  badge: string;
  description: string;
}

export interface Donor {
  id: string;
  name: string;
  amount: number;
  date: string;
  message?: string;
  tierName: string;
  isMonthly?: boolean;
}

export interface MembershipTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  targetAudience: string;
  popular?: boolean;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Jerseys' | 'Hoodies' | 'Caps' | 'Training Gear' | 'Equipment';
  image: string;
  rating: number;
  reviewsCount: number;
  sizes: string[];
  description: string;
  badge?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Match Report' | 'Player Feature' | 'Club Announcement' | 'Community';
  date: string;
  author: string;
  summary: string;
  content: string[];
  image: string;
  readTime: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Match Action' | 'Celebrations' | 'Historical 1958+' | 'Junior Academy' | 'Community';
  type: 'photo' | 'video';
  url: string;
  caption: string;
  date: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  phone: string;
  email: string;
  yearsActive: string;
}

export interface CartItem {
  item: MerchandiseItem;
  selectedSize: string;
  quantity: number;
}

export interface WeatherInfo {
  location: string;
  temperature: number;
  condition: string;
  humidity: string;
  wind: string;
  pitchCondition: string;
  uvIndex: string;
  rainChance: string;
  updatedAt: string;
}

export type NZResidencyStatus = 'NZ Citizen' | 'NZ Resident' | 'International Visitor / Other';

export interface MemberUser {
  id: string;
  username: string;
  email: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  nzStatus: NZResidencyStatus;
  nzIdType: 'NZ Passport' | 'NZ Driver License' | 'NZ Residence Visa' | 'RealMe Verified ID';
  nzIdNumber: string;
  securityDeclaration: boolean;
  memberTier: string;
  registeredAt: string;
  password?: string;
  emailCredentialsSentAt?: string;
  sessionToken?: string;
}

export interface EmailDispatchLog {
  id: string;
  recipientEmail: string;
  recipientName: string;
  username: string;
  sentAt: string;
  subject: string;
  bodyText: string;
  status: 'DISPATCHED' | 'DELIVERED';
}

export interface SponsorLogo {
  id: string;
  name: string;
  shortName: string;
  tier: 'Diamond Partner' | 'Platinum Partner' | 'Gold Partner' | 'Silver Partner' | 'Community Partner';
  category: string;
  logoBg: string;
  icon: string;
  tagline: string;
  website?: string;
  logoUrl?: string;
}

