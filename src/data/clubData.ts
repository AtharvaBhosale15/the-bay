import {
  Player,
  Team,
  Fixture,
  StandingsEntry,
  SponsorPackage,
  DonationTier,
  Donor,
  MembershipTier,
  MerchandiseItem,
  NewsArticle,
  GalleryItem,
  CommitteeMember,
  SponsorLogo
} from '../types';

export const CLUB_DETAILS = {
  name: "Bay of Plenty Indian Sports Club",
  shortName: "BOPISC",
  tagline: "Uniting Passion, Excellence & Community Since 1958",
  established: 1958,
  homeGround: "Smallbone Park, Devon Street, Rotorua, New Zealand",
  city: "Rotorua, Bay of Plenty, New Zealand",
  affiliation: "Rotorua Cricket Association (RCA) & Bay of Plenty Cricket Association (BOPCA)",
  league: "BOPCA Premier Grade",
  phone: "027 727 5226",
  email: "info@bopisc.co.nz",
  president: "Harpreet Singh",
  secretary: "Jagmohan Sandhu",
  headCoach: "Mandeep Singh (Former State Player)",
  premierCaptain: "Lovely Sandhu",
  notablePlayers: ["Bharat Popli (New Zealand Rep & First-Class Star)", "Lovely Sandhu (Premier Captain)"],
  primaryColor: "#f97316", // Flame Orange
  secondaryColor: "#0f172a", // Obsidian Black
  accentColor: "#f59e0b", // Gold
};

export const FEATURED_NEWS = {
  title: "BOPISC Dominates Otumoetai Cadets in 72-Run Premier Victory",
  summary: "Captain Lovely Sandhu produces a stunning all-round performance with 84 runs off 62 balls and 3 wickets to seal a dominant victory at Baurdell Park.",
  date: "July 19, 2026",
  author: "BOPISC Media Unit",
  image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200"
};

export const SPONSOR_LOGOS: SponsorLogo[] = [
  {
    id: "sp-1",
    name: "Thermal City Motors Rotorua",
    shortName: "Thermal Motors",
    tier: "Diamond Partner",
    category: "Automotive & Fleet",
    logoBg: "from-amber-500/20 via-orange-500/10 to-slate-900",
    icon: "car",
    tagline: "Official Vehicle & Fleet Partner of BOPISC Rotorua",
    website: "https://thermalcitymotors.co.nz",
    logoUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sp-2",
    name: "Bay Gold Kiwifruit Contractors",
    shortName: "Bay Gold NZ",
    tier: "Platinum Partner",
    category: "Agriculture & Horticulture",
    logoBg: "from-emerald-500/20 via-teal-500/10 to-slate-900",
    icon: "sprout",
    tagline: "Fueling Rotorua Grassroots Sports Excellence",
    website: "https://baygold.co.nz",
    logoUrl: "https://images.unsplash.com/photo-1585059819667-0ef8888031e6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sp-3",
    name: "Rotorua Indian Sweets & Spices",
    shortName: "Indian Sweets",
    tier: "Gold Partner",
    category: "Hospitality & Cuisine",
    logoBg: "from-orange-500/20 via-amber-500/10 to-slate-900",
    icon: "utensils",
    tagline: "Official Club Catering & Cultural Delights Partner",
    website: "https://rotoruasweets.co.nz",
    logoUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sp-4",
    name: "Geothermal Plumbing & Gas Ltd",
    shortName: "Geothermal Plumbing",
    tier: "Gold Partner",
    category: "Trades & Infrastructure",
    logoBg: "from-sky-500/20 via-blue-500/10 to-slate-900",
    icon: "wrench",
    tagline: "Smallbone Park Turf & Pavilion Maintenance Supporter",
    website: "https://geothermalplumbing.co.nz",
    logoUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sp-5",
    name: "Rotorua Curry House & Bar",
    shortName: "Curry House",
    tier: "Silver Partner",
    category: "Restaurant & Bar",
    logoBg: "from-rose-500/20 via-orange-500/10 to-slate-900",
    icon: "flame",
    tagline: "Official Post-Match Player Social Host",
    website: "https://rotoruacurryhouse.co.nz",
    logoUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sp-6",
    name: "Rotorua Energy Charitable Trust",
    shortName: "RECT Trust",
    tier: "Community Partner",
    category: "Community Development",
    logoBg: "from-indigo-500/20 via-purple-500/10 to-slate-900",
    icon: "building",
    tagline: "Junior Youth Academy & Pathways Grant Provider",
    website: "https://rotoruatrust.org.nz",
    logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
  }
];

export const PLAYERS_DATA: Player[] = [
  {
    id: "p1",
    name: "Bharat Popli",
    role: "Batsman",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Right-Arm Offbreak",
    jerseyNumber: 17,
    matches: 142,
    runs: 6240,
    battingAvg: 48.75,
    strikeRate: 88.4,
    highestScore: "181*",
    wickets: 18,
    bowlingAvg: 31.2,
    economy: 4.85,
    bestBowling: "3/24",
    hundreds: 16,
    fifties: 34,
    fiveWickets: 0,
    isFeatured: true,
    bio: "Bharat Popli is a legendary former Northern Districts First-Class star and New Zealand representative top-order batsman who learned his craft at BOPISC. A prolific run-scorer in BOPCA Premier grade.",
    achievements: [
      "Northern Districts First-Class Player of the Year (2015/16)",
      "Plunket Shield Top Run Scorer (1,000+ runs in a season)",
      "BOPISC All-Time Leading Run Scorer (6,200+ runs)",
      "RCA Premier Player of the Year (Multiple)"
    ],
    photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800",
    sponsorName: "Rotorua Indian Sweets & Spices",
    socialLinks: {
      instagram: "https://instagram.com/bharatpopli_cricket",
      facebook: "https://facebook.com/bharat.popli.cricket"
    }
  },
  {
    id: "p2",
    name: "Lovely Sandhu",
    role: "All-Rounder",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Right-Arm Fast-Medium",
    jerseyNumber: 7,
    matches: 118,
    runs: 3850,
    battingAvg: 36.6,
    strikeRate: 132.8,
    highestScore: "124*",
    wickets: 184,
    bowlingAvg: 19.4,
    economy: 4.35,
    bestBowling: "6/21",
    hundreds: 5,
    fifties: 22,
    fiveWickets: 8,
    isCaptain: true,
    isFeatured: true,
    bio: "Current Premier Captain and charismatic leader of BOPISC. An explosive middle-order finisher and relentless seam bowler who spearheads the BOPISC attack in BOPCA Premier Grade.",
    achievements: [
      "BOPISC Premier Captain (2022-Present)",
      "BOPCA Premier T20 Cup Champion Captain (2024)",
      "Match-winning 6/21 vs Mount Maunganui CC in Grand Final",
      "Over 3,800 runs and 180+ wickets in BOP Premier Grade"
    ],
    photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
    sponsorName: "Bay Gold Kiwifruit Contractors",
    socialLinks: {
      instagram: "https://instagram.com/lovelysandhu_bop",
      facebook: "https://facebook.com/lovelysandhubopisc"
    }
  },
  {
    id: "p3",
    name: "Gurwinder Singh",
    role: "Bowler",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Right-Arm Leg-Spin",
    jerseyNumber: 99,
    matches: 86,
    runs: 840,
    battingAvg: 16.8,
    strikeRate: 110.2,
    highestScore: "48*",
    wickets: 152,
    bowlingAvg: 17.8,
    economy: 3.92,
    bestBowling: "7/18",
    hundreds: 0,
    fifties: 0,
    fiveWickets: 6,
    isFeatured: true,
    bio: "Master spin bowler who tricks batsmen with sharp turn and deceptive flippers. Holds the best bowling figures in BOPISC history with 7/18.",
    achievements: [
      "Leading Wicket Taker BOPCA Premier Grade (2024/25)",
      "Best Bowling Figures in Club History (7/18 vs Greerton)",
      "150+ Premier Wickets for BOPISC"
    ],
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    sponsorName: "Thermal City Transport Rotorua"
  },
  {
    id: "p4",
    name: "Jasraj Dhanjal",
    role: "Wicket Keeper",
    battingStyle: "Left-Hand Bat",
    bowlingStyle: "Right-Arm Medium",
    jerseyNumber: 12,
    matches: 74,
    runs: 2410,
    battingAvg: 34.4,
    strikeRate: 124.5,
    highestScore: "108*",
    wickets: 4,
    bowlingAvg: 28.0,
    economy: 5.10,
    bestBowling: "2/12",
    hundreds: 2,
    fifties: 15,
    fiveWickets: 0,
    bio: "Agile gloveman behind the stumps and dynamic opening batsman who sets high-tempo starts for BOPISC.",
    achievements: [
      "Most Dismissals in RCA Premier Grade (42 catches, 11 stumpings)",
      "Century against Otumoetai Cadets CC"
    ],
    photoUrl: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=800",
    sponsorName: "Geothermal Plumbing Rotorua"
  },
  {
    id: "p5",
    name: "Amritpal Singh",
    role: "All-Rounder",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Left-Arm Orthodox Spin",
    jerseyNumber: 23,
    matches: 92,
    runs: 2980,
    battingAvg: 33.1,
    strikeRate: 118.0,
    highestScore: "115",
    wickets: 112,
    bowlingAvg: 21.3,
    economy: 4.10,
    bestBowling: "5/29",
    hundreds: 3,
    fifties: 18,
    fiveWickets: 3,
    bio: "Smooth left-arm spinner and dependable top-order batsman. Known for controlling the middle overs.",
    achievements: [
      "BOPISC Player of the Season (2023)",
      "100+ Premier Wickets & 2,500+ Runs Double"
    ],
    photoUrl: "https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p6",
    name: "Navneet Sharma",
    role: "Batsman",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Right-Arm Medium",
    jerseyNumber: 18,
    matches: 65,
    runs: 2150,
    battingAvg: 35.8,
    strikeRate: 128.2,
    highestScore: "112",
    wickets: 14,
    bowlingAvg: 26.5,
    economy: 5.20,
    bestBowling: "3/35",
    hundreds: 2,
    fifties: 12,
    fiveWickets: 0,
    bio: "Classical stroke player with elegant cover drives and strong power hitting down the ground.",
    achievements: ["BOPCA Premier T20 Half-Century in 22 Balls"],
    photoUrl: "https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p7",
    name: "Manpreet Singh",
    role: "Bowler",
    battingStyle: "Right-Hand Bat",
    bowlingStyle: "Right-Arm Express Fast",
    jerseyNumber: 88,
    matches: 58,
    runs: 420,
    battingAvg: 12.0,
    strikeRate: 105.0,
    highestScore: "34",
    wickets: 104,
    bowlingAvg: 18.9,
    economy: 4.25,
    bestBowling: "6/32",
    hundreds: 0,
    fifties: 0,
    fiveWickets: 4,
    bio: "The speed merchant of Rotorua. Bowls fiery 135+ km/h bouncers and lethal yorkers at the death.",
    achievements: ["Fastest Bowler in Bay of Plenty Premier Grade 2024"],
    photoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p8",
    name: "Sukhjit Gill",
    role: "All-Rounder",
    battingStyle: "Left-Hand Bat",
    bowlingStyle: "Right-Arm Offbreak",
    jerseyNumber: 33,
    matches: 48,
    runs: 1350,
    battingAvg: 30.0,
    strikeRate: 122.0,
    highestScore: "82*",
    wickets: 45,
    bowlingAvg: 22.8,
    economy: 4.60,
    bestBowling: "4/28",
    hundreds: 0,
    fifties: 8,
    fiveWickets: 0,
    bio: "Promising youngster who represented Bay of Plenty U19 and is making waves in senior cricket.",
    achievements: ["Bay of Plenty U19 Representative Player"],
    photoUrl: "https://images.unsplash.com/photo-1512719994953-eabf50895df7?auto=format&fit=crop&q=80&w=800"
  }
];

export const TEAMS_DATA: Team[] = [
  {
    id: "t1",
    name: "BOPISC Premier XI",
    category: "BOPCA Premier Grade",
    captain: "Lovely Sandhu",
    coach: "Mandeep Singh",
    manager: "Jagmohan Sandhu",
    description: "Our flagship side competing in the elite Bay of Plenty Cricket Association Premier Grade. Multiple-time trophy winners known for explosive batting and disciplined bowling.",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200",
    achievements: [
      "BOPCA Premier T20 Champions 2021 & 2024",
      "RCA Premier Championship Winners 2022 & 2025",
      "Williams Cup Finalists 2023"
    ]
  },
  {
    id: "t2",
    name: "BOPISC Development XI",
    category: "Reserve / Grade 2",
    captain: "Parminder Kaler",
    coach: "Gurwinder Singh",
    manager: "Harman Virdi",
    description: "The stepping stone for upcoming talents and club stalwarts competing in RCA Reserve Championship, nurturing high-potential youngsters for Premier selection.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200",
    achievements: [
      "RCA Reserve Cup Winners 2023",
      "Unbeaten Home Record at Smallbone Park 2024"
    ]
  },
  {
    id: "t3",
    name: "Junior Academy & Pathways",
    category: "U10, U13, U16 Pathways",
    captain: "Youth Leaders",
    coach: "Bharat Popli & Certified Level 2 Coaches",
    manager: "Kulwinder Singh",
    description: "Free and subsidized grassroots cricket training for boys and girls across Rotorua, providing equipment, expert coaching, and pathways to Bay of Plenty representative teams.",
    image: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=1200",
    achievements: [
      "Over 120+ Junior Members Enrolled",
      "8 Players selected for Bay of Plenty Representative Squads",
      "Weekly Skills Clinics at Smallbone Park"
    ]
  },
  {
    id: "t4",
    name: "Women's Cricket Squad (Future Ready)",
    category: "Development & T20 League",
    captain: "Kiranpreet Kaur",
    coach: "Surinder Gill",
    manager: "Manpreet Kaur",
    description: "A pioneering initiative launching in 2026 to encourage women and young girls in Rotorua to participate in social and competitive cricket leagues across the Bay of Plenty.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200",
    achievements: [
      "25+ Active Female Participants",
      "Inaugural Women's T20 Exhibition Trophy Winners 2025"
    ]
  }
];

export const FIXTURES_DATA: Fixture[] = [
  {
    id: "fix-1",
    date: "2026-07-25",
    time: "11:00 AM NZST",
    venue: "Smallbone Park Oval 1, Rotorua",
    opponent: "Mount Maunganui CC",
    format: "50-Overs Premier",
    status: "Upcoming",
    resultSummary: "BOPCA Premier Grade Round 8 - Match of the Round",
    preview: {
      headline: "Top-of-Table Blockbuster: BOPISC Host Rivals Mount Maunganui CC at Smallbone Park",
      writeUp: "The blockbuster clash of Round 8 arrives at Smallbone Park Oval 1 as league leaders Bay of Plenty Indian Sports Club (BOPISC) host fiercely competitive title rivals Mount Maunganui CC in a high-stakes 50-over Premier Grade encounter. BOPISC enter on a 4-match winning streak following a commanding 72-run victory over Otumoetai Cadets CC, anchored by Captain Lovely Sandhu's match-winning 84 off 62 balls and spin maestro Gurwinder Singh. Former First-Class legend Bharat Popli, coming off his milestone 6,000th career Premier run, spearheads a potent batting line-up alongside explosive opener Jasraj Dhanjal. Mount Maunganui CC boast an experienced seam attack and deep batting, making this fixture a decisive test for top-seed positioning ahead of the playoffs.",
      pitchReport: "Smallbone Park Oval 1 grass wicket is expected to present a true, hard surface with uniform bounce. A light morning moisture layer may assist seamers in the opening 8-10 overs before flattening into an excellent batting track under warm conditions.",
      keyMatchup: "Bharat Popli (BOPISC Lead Anchor) vs Mt Maunganui Opening Seam Attack — Popli's immaculate technique and timing will be critical in neutralizing the visitors' new-ball movement.",
      headToHead: "BOPISC 3 Wins, Mt Maunganui CC 2 Wins (Last 5 Premier Matches)",
      formGuideBopisc: ["W", "W", "W", "W", "L"],
      formGuideOpponent: ["W", "W", "L", "W", "W"],
      squad: [
        {
          id: "sq-1",
          name: "Bharat Popli",
          role: "Top-Order Specialist Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 17,
          seasonStats: "382 Runs • Avg 63.6 • Highest 134",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-2",
          name: "Jasraj Dhanjal",
          role: "Wicketkeeper Batter",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 12,
          seasonStats: "245 Runs • 11 Catches & 3 Stumpings",
          photoUrl: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=800",
          isWicketkeeper: true
        },
        {
          id: "sq-3",
          name: "Navneet Sharma",
          role: "Top-Order Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 18,
          seasonStats: "210 Runs • SR 128.2",
          photoUrl: "https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-4",
          name: "Lovely Sandhu",
          role: "Captain & Seam All-Rounder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Fast-Medium",
          jerseyNumber: 7,
          seasonStats: "310 Runs & 16 Wkts • Avg 18.2",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          isCaptain: true
        },
        {
          id: "sq-5",
          name: "Amritpal Singh",
          role: "Vice-Captain & Spin All-Rounder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Left-Arm Orthodox Spin",
          jerseyNumber: 23,
          seasonStats: "195 Runs & 14 Wkts • Econ 4.10",
          photoUrl: "https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=800",
          isViceCaptain: true
        },
        {
          id: "sq-6",
          name: "Sukhjit Gill",
          role: "Middle-Order Batter / Off-Spinner",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 33,
          seasonStats: "165 Runs & 8 Wkts",
          photoUrl: "https://images.unsplash.com/photo-1512719994953-eabf50895df7?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-7",
          name: "Gurwinder Singh",
          role: "Lead Leg-Spin Specialist",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Leg-Spin",
          jerseyNumber: 99,
          seasonStats: "22 Wickets • Best 5/24 • Econ 3.85",
          photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-8",
          name: "Manpreet Singh",
          role: "Express Strike Fast Bowler",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Express Fast",
          jerseyNumber: 88,
          seasonStats: "18 Wickets • Best 5/38 • 135+ km/h",
          photoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-9",
          name: "Hardeep Singh",
          role: "Death-Overs Seam Bowler",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium-Fast",
          jerseyNumber: 11,
          seasonStats: "12 Wickets • Econ 4.60",
          photoUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-10",
          name: "Sarabjit Singh",
          role: "Left-Arm Fast-Medium Bowler",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Left-Arm Fast-Medium",
          jerseyNumber: 45,
          seasonStats: "10 Wickets • Best 3/28",
          photoUrl: "https://images.unsplash.com/photo-1607734834519-d8576ae60ea6?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-11",
          name: "Gurpreet Bains",
          role: "Middle-Order Batter & Slip Fielder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 5,
          seasonStats: "142 Runs • 8 Catches",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-12",
          name: "Mandeep Singh",
          role: "12th Man / Fast Bowling Reserve",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 10,
          seasonStats: "Reserve Squad Member & Sub Fielder",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          is12thMan: true
        }
      ]
    }
  },
  {
    id: "fix-2",
    date: "2026-08-01",
    time: "11:00 AM NZST",
    venue: "Pembroke Park, Taupo",
    opponent: "Lake Taupo CC",
    format: "50-Overs Premier",
    status: "Upcoming",
    resultSummary: "Away Fixture - Premier League clash",
    preview: {
      headline: "Road Expedition: BOPISC Travel to Pembroke Park for Clash Against Lake Taupo CC",
      writeUp: "BOPISC head down to Taupo for Round 9 seeking to maintain momentum on the road at Pembroke Park. Lake Taupo CC present a stubborn challenge on their home deck with spin-friendly conditions. The BOPISC spin department led by Gurwinder Singh and Amritpal Singh will play a crucial role in restricting the hosts, while Bharat Popli and Lovely Sandhu will look to build a imposing total on a pitch that slows down as the afternoon progresses.",
      pitchReport: "Pembroke Park wicket is notoriously dry with low bounce, favoring orthodox spin and slow cutters in the second half.",
      keyMatchup: "Gurwinder Singh (BOPISC Leg Spinner) vs Lake Taupo Middle Order.",
      headToHead: "BOPISC 4 Wins, Lake Taupo CC 1 Win (Last 5 Premier Matches)",
      formGuideBopisc: ["W", "W", "W", "W", "W"],
      formGuideOpponent: ["L", "L", "W", "L", "L"],
      squad: [
        {
          id: "sq-201",
          name: "Bharat Popli",
          role: "Top-Order Specialist Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 17,
          seasonStats: "382 Runs • Avg 63.6",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-202",
          name: "Jasraj Dhanjal",
          role: "Wicketkeeper Batter",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 12,
          seasonStats: "245 Runs • 11 Catches & 3 Stumpings",
          photoUrl: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=800",
          isWicketkeeper: true
        },
        {
          id: "sq-203",
          name: "Navneet Sharma",
          role: "Top-Order Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 18,
          seasonStats: "210 Runs",
          photoUrl: "https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-204",
          name: "Lovely Sandhu",
          role: "Captain & Seam All-Rounder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Fast-Medium",
          jerseyNumber: 7,
          seasonStats: "310 Runs & 16 Wkts",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          isCaptain: true
        },
        {
          id: "sq-205",
          name: "Amritpal Singh",
          role: "Vice-Captain & Spin All-Rounder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Left-Arm Orthodox Spin",
          jerseyNumber: 23,
          seasonStats: "195 Runs & 14 Wkts",
          photoUrl: "https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=800",
          isViceCaptain: true
        },
        {
          id: "sq-206",
          name: "Sukhjit Gill",
          role: "Middle-Order Batter",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 33,
          seasonStats: "165 Runs & 8 Wkts",
          photoUrl: "https://images.unsplash.com/photo-1512719994953-eabf50895df7?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-207",
          name: "Gurwinder Singh",
          role: "Lead Leg-Spin Specialist",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Leg-Spin",
          jerseyNumber: 99,
          seasonStats: "22 Wickets • Best 5/24",
          photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-208",
          name: "Manpreet Singh",
          role: "Express Strike Fast Bowler",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Express Fast",
          jerseyNumber: 88,
          seasonStats: "18 Wickets • 135+ km/h",
          photoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-209",
          name: "Hardeep Singh",
          role: "Medium-Fast Bowler",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium-Fast",
          jerseyNumber: 11,
          seasonStats: "12 Wickets",
          photoUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-210",
          name: "Sarabjit Singh",
          role: "Left-Arm Seam Bowler",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Left-Arm Fast-Medium",
          jerseyNumber: 45,
          seasonStats: "10 Wickets",
          photoUrl: "https://images.unsplash.com/photo-1607734834519-d8576ae60ea6?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-211",
          name: "Gurpreet Bains",
          role: "Middle-Order Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 5,
          seasonStats: "142 Runs",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-212",
          name: "Mandeep Singh",
          role: "12th Man / Sub Fielder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 10,
          seasonStats: "Reserve Squad Member",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          is12thMan: true
        }
      ]
    }
  },
  {
    id: "fix-3",
    date: "2026-08-08",
    time: "12:00 PM NZST",
    venue: "Smallbone Park Oval 1, Rotorua",
    opponent: "Greerton CC",
    format: "T20 Premier",
    status: "Upcoming",
    resultSummary: "Super T20 Double Header",
    preview: {
      headline: "Super T20 Showdown: Explosive Power-Hitting at Smallbone Park",
      writeUp: "A fast-paced T20 double-header at Smallbone Park sees BOPISC take on Greerton CC in a high-octane encounter. Expect fireworks as Lovely Sandhu and Jasraj Dhanjal unleash big hits against Greerton's seamers, while express bowler Manpreet Singh aims to shatter stumps in the powerplay.",
      pitchReport: "Hard boundary pitch prepared for maximum T20 run-scoring with short boundaries on the eastern embankment.",
      keyMatchup: "Lovely Sandhu (BOPISC Captain Power-Hitter) vs Greerton Death Bowlers.",
      headToHead: "BOPISC 3 Wins, Greerton CC 2 Wins",
      formGuideBopisc: ["W", "W", "W", "W", "W"],
      formGuideOpponent: ["W", "L", "W", "W", "L"],
      squad: [
        {
          id: "sq-301",
          name: "Bharat Popli",
          role: "Top-Order Specialist Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 17,
          seasonStats: "382 Runs • SR 138.5 in T20s",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-302",
          name: "Jasraj Dhanjal",
          role: "Wicketkeeper Batter",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 12,
          seasonStats: "245 Runs • Powerplay Specialist",
          photoUrl: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=800",
          isWicketkeeper: true
        },
        {
          id: "sq-303",
          name: "Navneet Sharma",
          role: "Top-Order Batter",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 18,
          seasonStats: "210 Runs",
          photoUrl: "https://images.unsplash.com/photo-1562077772-3bd90403f7f0?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-304",
          name: "Lovely Sandhu",
          role: "Captain & Finisher",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Fast-Medium",
          jerseyNumber: 7,
          seasonStats: "310 Runs & 16 Wkts • SR 158.0",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          isCaptain: true
        },
        {
          id: "sq-305",
          name: "Amritpal Singh",
          role: "Vice-Captain & Spin All-Rounder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Left-Arm Orthodox Spin",
          jerseyNumber: 23,
          seasonStats: "195 Runs & 14 Wkts",
          photoUrl: "https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=800",
          isViceCaptain: true
        },
        {
          id: "sq-306",
          name: "Sukhjit Gill",
          role: "Middle-Order Batter",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 33,
          seasonStats: "165 Runs",
          photoUrl: "https://images.unsplash.com/photo-1512719994953-eabf50895df7?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-307",
          name: "Gurwinder Singh",
          role: "Leg-Spin Specialist",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Leg-Spin",
          jerseyNumber: 99,
          seasonStats: "22 Wickets • Econ 3.85",
          photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-308",
          name: "Manpreet Singh",
          role: "Express Strike Bowler",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Express Fast",
          jerseyNumber: 88,
          seasonStats: "18 Wickets • 135+ km/h",
          photoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-309",
          name: "Hardeep Singh",
          role: "Death-Overs Specialist",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium-Fast",
          jerseyNumber: 11,
          seasonStats: "12 Wickets",
          photoUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-310",
          name: "Sarabjit Singh",
          role: "Left-Arm Fast Bowler",
          battingStyle: "Left-Hand Bat",
          bowlingStyle: "Left-Arm Fast-Medium",
          jerseyNumber: 45,
          seasonStats: "10 Wickets",
          photoUrl: "https://images.unsplash.com/photo-1607734834519-d8576ae60ea6?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-311",
          name: "Gurpreet Bains",
          role: "Batter / Fielder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Offbreak",
          jerseyNumber: 5,
          seasonStats: "142 Runs",
          photoUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
        },
        {
          id: "sq-312",
          name: "Mandeep Singh",
          role: "12th Man / Sub Fielder",
          battingStyle: "Right-Hand Bat",
          bowlingStyle: "Right-Arm Medium",
          jerseyNumber: 10,
          seasonStats: "Reserve Squad Member",
          photoUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
          is12thMan: true
        }
      ]
    }
  },
  {
    id: "fix-4",
    date: "2026-07-18",
    time: "11:00 AM NZST",
    venue: "Baurdell Park, Tauranga",
    opponent: "Otumoetai Cadets CC",
    format: "50-Overs Premier",
    status: "Completed",
    bopiscScore: "284/6 (50.0 ov)",
    opponentScore: "212 all out (44.2 ov)",
    resultSummary: "BOPISC won by 72 runs",
    manOfMatch: "Lovely Sandhu (84 runs & 3/28)",
    topPerformers: "L. Sandhu 84 (62), B. Popli 72 (80), G. Singh 4/31"
  },
  {
    id: "fix-5",
    date: "2026-07-11",
    time: "11:00 AM NZST",
    venue: "Smallbone Park, Rotorua",
    opponent: "Rotorua CC",
    format: "50-Overs Premier",
    status: "Completed",
    bopiscScore: "312/5 (50.0 ov)",
    opponentScore: "228 all out (46.1 ov)",
    resultSummary: "BOPISC won by 84 runs",
    manOfMatch: "Bharat Popli (134 off 118 balls)",
    topPerformers: "B. Popli 134, J. Dhanjal 68, M. Singh 5/38"
  },
  {
    id: "fix-6",
    date: "2026-07-04",
    time: "12:30 PM NZST",
    venue: "Te Puke Domain, Te Puke",
    opponent: "Te Puke CC",
    format: "T20 Premier",
    status: "Completed",
    bopiscScore: "188/4 (20.0 ov)",
    opponentScore: "156/8 (20.0 ov)",
    resultSummary: "BOPISC won by 32 runs",
    manOfMatch: "Amritpal Singh (48* & 2/19)",
    topPerformers: "N. Sharma 52, A. Singh 48*, G. Singh 3/22"
  }
];

export const STANDINGS_DATA: StandingsEntry[] = [
  { rank: 1, team: "Bay of Plenty Indian Sports Club (BOPISC)", played: 7, won: 6, lost: 1, tied: 0, points: 24, nrr: "+1.420" },
  { rank: 2, team: "Mount Maunganui CC", played: 7, won: 5, lost: 2, tied: 0, points: 20, nrr: "+0.985" },
  { rank: 3, team: "Greerton CC", played: 7, won: 4, lost: 3, tied: 0, points: 16, nrr: "+0.310" },
  { rank: 4, team: "Otumoetai Cadets CC", played: 7, won: 3, lost: 4, tied: 0, points: 12, nrr: "-0.240" },
  { rank: 5, team: "Rotorua CC", played: 7, won: 2, lost: 5, tied: 0, points: 8, nrr: "-0.810" },
  { rank: 6, team: "Lake Taupo CC", played: 7, won: 1, lost: 6, tied: 0, points: 4, nrr: "-1.650" }
];

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    id: "sp-diamond",
    name: "Diamond Partner",
    price: 15000,
    colorTheme: "from-amber-400 via-orange-500 to-amber-600",
    tagline: "Exclusive Principal Club & Front-of-Jersey Sponsor",
    description: "The ultimate sports branding partnership in Bay of Plenty. Your business becomes the official title partner of BOPISC across all Premier teams and digital channels.",
    jerseyBranding: "Primary Front-of-Jersey Logo Placement on all Premier & Development Playing Kits",
    groundSignage: "4x High-Impact 3m x 1m Boundary Banners at Smallbone Park Main Oval",
    vipPasses: 10,
    isPopular: true,
    features: [
      "Front-of-Jersey Logo on all Senior & Junior Kits",
      "Title Sponsor credit in all TV, Radio, Newspaper & Digital Press Releases",
      "4 Boundary Signboards at Smallbone Park",
      "Dedicated Custom Sponsor Feature Video & Social Media Posts (50,000+ reach)",
      "VIP Pavilion Table & Hospitality at all Home Premier Matches",
      "Prominent Logo on Website Header, Footer & Live Stream Score Overlays",
      "Exclusive Co-Branded Club Merchandise & Player Meet & Greets"
    ]
  },
  {
    id: "sp-platinum",
    name: "Platinum Partner",
    price: 7500,
    colorTheme: "from-slate-200 via-zinc-400 to-slate-500",
    tagline: "Back-of-Jersey & Academy Naming Rights",
    description: "High-visibility partnership giving your brand prime exposure across all Bay of Plenty Premier matches and Junior Pathways.",
    jerseyBranding: "Upper Back-of-Jersey Logo Placement on Premier & Development Kits",
    groundSignage: "2x 3m x 1m Boundary Banners at Smallbone Park",
    vipPasses: 6,
    features: [
      "Back-of-Jersey Logo on Premier Kits",
      "2 Boundary Banners at Smallbone Park",
      "Monthly Social Media Spotlight & Company Profile",
      "Logo on BOPISC Website Sponsor Carousel",
      "VIP Invitations to Annual BOPISC Awards Night",
      "Corporate Networking Dinners with Club Executive"
    ]
  },
  {
    id: "sp-gold",
    name: "Gold Sponsor",
    price: 3500,
    colorTheme: "from-yellow-400 to-amber-500",
    tagline: "Sleeve Branding & Ground Advertising",
    description: "Excellent return on investment for local and regional businesses seeking high community goodwill and sports exposure.",
    jerseyBranding: "Left Sleeve Logo Placement on Playing Jerseys",
    groundSignage: "1x 3m x 1m Boundary Signboard at Smallbone Park",
    vipPasses: 4,
    features: [
      "Sleeve Logo on Premier Playing Apparel",
      "1 Boundary Signboard at Smallbone Park",
      "Quarterly Social Media Feature",
      "Logo & Link on BOPISC Official Website",
      "VIP Entry to Home Premier Match Hospitality"
    ]
  },
  {
    id: "sp-silver",
    name: "Silver Sponsor",
    price: 1500,
    colorTheme: "from-slate-300 to-slate-400",
    tagline: "Training Apparel & Digital Branding",
    description: "Ideal for growing businesses looking to connect with Rotorua's vibrant sports community.",
    jerseyBranding: "Training Shirt Logo Placement",
    groundSignage: "Smallbone Park Clubroom Wall Plaque",
    vipPasses: 2,
    features: [
      "Logo on Official BOPISC Training Warm-up Tops",
      "Clubroom Wall Sponsor Plaque",
      "Social Media Welcome Announcement",
      "Website Sponsor Directory Listing"
    ]
  },
  {
    id: "sp-bronze",
    name: "Bronze Supporter",
    price: 500,
    colorTheme: "from-amber-600 to-orange-700",
    tagline: "Community Business Booster",
    description: "Entry-level sponsorship for small businesses wanting to back grassroots cricket in Rotorua.",
    jerseyBranding: "Website & Digital Roster Listing",
    groundSignage: "Digital Sponsor Wall",
    vipPasses: 2,
    features: [
      "Digital Sponsor Recognition Wall",
      "Website Directory Listing",
      "Certificate of Community Support",
      "Invitation to Club Community Day"
    ]
  }
];

export const FUNDRAISING_CAMPAIGN = {
  headline: "Support Our Overseas Professional & Junior Pathway 2026",
  description: "We are currently raising funds to sign an international professional player who will bolster our Premier Grade title pursuit while running weekly coaching clinics for junior cricketers in Rotorua.",
  targetAmount: 25000,
  raisedAmount: 18450,
  daysRemaining: 18,
  donorCount: 142,
  donorWall: [
    { id: "d1", name: "Rotorua Indian Association", amount: 2500, date: "2026-07-20", message: "Proud to support BOPISC's junior pathway!", tierName: "Champion Donor", isMonthly: false },
    { id: "d2", name: "Thermal City Motors", amount: 1000, date: "2026-07-19", message: "All the best for the Premier Grade season!", tierName: "Platinum Donor", isMonthly: false },
    { id: "d3", name: "Gurpreet & Family", amount: 500, date: "2026-07-18", message: "Bring home the Williams Cup boys!", tierName: "Gold Donor", isMonthly: true },
    { id: "d4", name: "Rotorua Spice World", amount: 250, date: "2026-07-16", message: "Keep growing Rotorua cricket talent.", tierName: "Silver Donor", isMonthly: false },
    { id: "d5", name: "Manjit Singh Kaler", amount: 100, date: "2026-07-15", message: "Great initiative for our kids.", tierName: "Bronze Donor", isMonthly: true }
  ] as Donor[]
};

export const DONATION_TIERS: DonationTier[] = [
  { id: "dt-1", name: "Supporter", amount: 20, badge: "🥉 Tiger Badge", description: "Provides match balls for junior coaching sessions." },
  { id: "dt-2", name: "Club Friend", amount: 50, badge: "🥈 Silver Tiger", description: "Funds protective helmets & gear for underprivileged junior players." },
  { id: "dt-3", name: "Bronze Donor", amount: 100, badge: "🥇 Gold Tiger", description: "Subsidizes junior tournament registration fees." },
  { id: "dt-4", name: "Silver Donor", amount: 250, badge: "⭐ Star Sponsor", description: "Sponsors pitch preparation & turf maintenance at Smallbone Park." },
  { id: "dt-5", name: "Gold Donor", amount: 500, badge: "👑 Crown Patron", description: "Directly funds overseas pro travel & coaching stipends." },
  { id: "dt-6", name: "Platinum Champion", amount: 1000, badge: "💎 Diamond Benefactor", description: "VIP Clubroom Naming Recognition & Permanent Plaque." }
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "m-junior",
    name: "Junior Academy Membership",
    price: 80,
    period: "Annual Season",
    description: "For boys & girls aged 5 to 16. Includes coaching, playing kit, and match fees.",
    targetAudience: "Juniors (U8 to U16)",
    features: [
      "Official BOPISC Junior Playing Shirt",
      "Weekly Coaching Clinics at Smallbone Park with Premier Players",
      "RCA Junior League Match Entry & Umpiring",
      "End of Season Trophy & Awards Certificate",
      "10% Discount on Club Merchandise"
    ]
  },
  {
    id: "m-senior",
    name: "Senior Player Membership",
    price: 180,
    period: "Annual Season",
    description: "For Premier & Reserve Grade registered competitive players.",
    targetAudience: "Senior Cricketers (17+)",
    popular: true,
    features: [
      "Full BOPCA Premier & RCA Competition Registration",
      "Access to Smallbone Park Turf Nets & Gym Facilities",
      "Personalized Playing & Training Clothing Pack",
      "Weekly High-Performance Group Coaching",
      "Voting Rights at BOPISC Annual General Meeting"
    ]
  },
  {
    id: "m-family",
    name: "Family Supporter Membership",
    price: 280,
    period: "Annual Season",
    description: "Covers 2 Adults and up to 3 Juniors. Ultimate family club involvement.",
    targetAudience: "Families & Supporters",
    features: [
      "2 Adult Supporter Passes & 2 Junior Player Registrations",
      "Exclusive Family Clubroom Lounge Access during Home Games",
      "2x Free BOPISC Official Club Caps",
      "Invitations to Club Cultural Nights & BBQs",
      "15% Discount in Official Online Shop"
    ]
  },
  {
    id: "m-life",
    name: "Life Member / Patron",
    price: 1000,
    period: "Lifetime",
    description: "Honorary lifetime membership for club benefactors and legacy stalwarts.",
    targetAudience: "Patrons & Donors",
    features: [
      "Lifetime VIP Matchday Pavilion Access at Smallbone Park",
      "Gold Engraved Life Member Plaque in Clubrooms",
      "VIP Seating & Dinner at Annual Awards Gala",
      "Custom Embroidered Blazer Badge & Executive Merchandise Kit",
      "Permanent Voting Rights on Club Executive Council"
    ]
  }
];

export const MERCHANDISE_DATA: MerchandiseItem[] = [
  {
    id: "merch-1",
    name: "BOPISC Official Premier Playing Jersey 2026",
    price: 85,
    originalPrice: 100,
    category: "Jerseys",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 38,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    description: "Official moisture-wicking breathable playing shirt worn by BOPISC Premier XI in BOPCA matches. Features woven club crest, orange-black tiger gradients, and sponsor logos.",
    badge: "Best Seller"
  },
  {
    id: "merch-2",
    name: "Tiger Elite Heavyweight Hoodie - Obsidian Black",
    price: 95,
    originalPrice: 110,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    reviewsCount: 29,
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "Ultra-warm fleece hoodie with metallic gold tiger crest embroidery and fleece lining. Perfect for Rotorua winter training and evening match spectators.",
    badge: "Popular"
  },
  {
    id: "merch-3",
    name: "BOPISC Snapback Supporter Cap - Flame Orange",
    price: 35,
    category: "Caps",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviewsCount: 42,
    sizes: ["One Size"],
    description: "Premium structured snapback cap with 3D high-density tiger emblem embroidery. Adjustable fit for maximum comfort."
  },
  {
    id: "merch-4",
    name: "Pro Training & Warm-Up Performance Polo",
    price: 65,
    category: "Training Gear",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    reviewsCount: 19,
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "Lightweight quick-dry poly-spandex polo with subtle orange trim. Ideal for coaching, travel, and casual supporter wear."
  },
  {
    id: "merch-5",
    name: "BOPISC Tour Wheelie Cricket Duffle Bag (110L)",
    price: 135,
    originalPrice: 160,
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 15,
    sizes: ["Standard 110L"],
    description: "Heavy-duty 1680D nylon cricket bag with dual bat sleeves, shoe tunnel, padded straps, and durable off-road wheels.",
    badge: "New Arrival"
  },
  {
    id: "merch-6",
    name: "Pro Performance Tracksuit Pants",
    price: 70,
    category: "Training Gear",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    reviewsCount: 12,
    sizes: ["S", "M", "L", "XL"],
    description: "Slim-fit athletic track pants with zippered ankles and embroidered logo."
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-1",
    title: "BOPISC Dominates Otumoetai Cadets in 72-Run Premier Victory",
    category: "Match Report",
    date: "July 19, 2026",
    author: "BOPISC Media Unit",
    summary: "Captain Lovely Sandhu produces a stunning all-round performance with 84 runs off 62 balls and 3 wickets to seal a dominant victory at Baurdell Park.",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200",
    readTime: "4 min read",
    featured: true,
    content: [
      "Bay of Plenty Indian Sports Club (BOPISC) consolidated their position at the top of the BOPCA Premier Grade table with an emphatic 72-run win over Otumoetai Cadets at Baurdell Park.",
      "Electing to bat first, BOPISC laid a solid foundation through openers Jasraj Dhanjal (45) and Navneet Sharma (38), before captain Lovely Sandhu unleashed an array of boundaries in a blistering 84 off just 62 deliveries.",
      "In response, Cadets were kept under constant pressure by speedster Manpreet Singh (2/24) and mystery spinner Gurwinder Singh (4/31), restricting the hosts to 212 all out in 44.2 overs.",
      "BOPISC now prepares to host rival Mount Maunganui CC at Smallbone Park Oval 1 this coming Saturday at 11:00 AM."
    ]
  },
  {
    id: "news-2",
    title: "Bharat Popli Reaches Milestone 6,000 Premier Runs for BOPISC",
    category: "Player Feature",
    date: "July 12, 2026",
    author: "Media Desk",
    summary: "Legendary former Northern Districts state batter Bharat Popli becomes the first player in club history to cross 6,000 Premier Grade runs.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200",
    readTime: "3 min read",
    content: [
      "In a historic moment at Smallbone Park, Bharat Popli stroked a boundary off Rotorua CC to pass 6,000 career runs for BOPISC.",
      "Popli, who made his First-Class debut for Northern Districts in 2012 and went on to score over 1,000 Plunket Shield runs in a single season, remains a beacon of excellence for young Rotorua cricketers.",
      "'BOPISC is my home and my family,' Popli remarked during the post-match presentation. 'Seeing our junior players coming through the ranks gives me immense pride.'"
    ]
  },
  {
    id: "news-3",
    title: "BOPISC Launches $25,000 Overseas Pro & Junior Development Campaign",
    category: "Club Announcement",
    date: "July 5, 2026",
    author: "Club Executive Council",
    summary: "Community campaign kicked off to bring an overseas professional player who will conduct weekly free junior coaching clinics across Rotorua schools.",
    image: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=1200",
    readTime: "5 min read",
    content: [
      "BOPISC has officially unveiled an ambitious fundraising campaign to raise $25,000 for the 2026/27 season.",
      "The funds will directly cover the recruitment of an international professional cricketer who will also serve as Head Youth Development Officer for Rotorua schools.",
      "Local businesses and community members can donate online, select custom sponsorship tiers, or purchase raffle tickets at Smallbone Park."
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Captain Lovely Sandhu Celebrating 84 Runs at Baurdell Park",
    category: "Match Action",
    type: "photo",
    url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1000",
    caption: "Lovely Sandhu raises his bat after a match-winning half-century against Cadets CC.",
    date: "2026-07-18"
  },
  {
    id: "gal-2",
    title: "Smallbone Park Oval 1 Pitch Preparation",
    category: "Historical 1958+",
    type: "photo",
    url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1000",
    caption: "The pristine turf wicket at Smallbone Park, home of BOPISC since 1958.",
    date: "2026-07-10"
  },
  {
    id: "gal-3",
    title: "Junior Academy Saturday Morning Coaching Clinic",
    category: "Junior Academy",
    type: "photo",
    url: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=1000",
    caption: "Over 80 junior boys and girls practicing net sessions with senior BOPISC players.",
    date: "2026-07-05"
  },
  {
    id: "gal-4",
    title: "BOPCA Premier T20 Cup Victory Celebrations",
    category: "Celebrations",
    type: "photo",
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000",
    caption: "BOPISC Premier XI lifting the Bay of Plenty T20 Trophy at Tauranga Domain.",
    date: "2025-03-20"
  },
  {
    id: "gal-5",
    title: "Bharat Popli Masterclass Drive Highlights",
    category: "Match Action",
    type: "photo",
    url: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1000",
    caption: "Bharat Popli executing a textbook cover drive against Greerton CC.",
    date: "2026-06-14"
  },
  {
    id: "gal-6",
    title: "Cultural Evening & Annual Awards Night 2025",
    category: "Community",
    type: "photo",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000",
    caption: "BOPISC members, families and sponsors celebrating a memorable season at Rotorua Event Centre.",
    date: "2025-04-12"
  }
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: "cm-1",
    name: "Harpreet Singh",
    role: "Club President",
    bio: "Long-standing club leader and community advocate who has overseen BOPISC infrastructure growth and junior development expansion since 2018.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    phone: "027 727 5226",
    email: "president@bopisc.co.nz",
    yearsActive: "15 Years at Club"
  },
  {
    id: "cm-2",
    name: "Jagmohan Sandhu",
    role: "Secretary & Operations Director",
    bio: "Manages BOPCA fixture scheduling, venue bookings, sponsorship contracts, and Rotorua District Council relations.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    phone: "021 884 9201",
    email: "secretary@bopisc.co.nz",
    yearsActive: "12 Years at Club"
  },
  {
    id: "cm-3",
    name: "Kulwinder Singh",
    role: "Junior Academy Director",
    bio: "Certified NZC Level 2 Coach passionate about introducing Rotorua youth to cricket and creating rep pathways.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
    phone: "022 419 3388",
    email: "juniors@bopisc.co.nz",
    yearsActive: "8 Years at Club"
  },
  {
    id: "cm-4",
    name: "Mandeep Singh",
    role: "Head Coach - Premier XI",
    bio: "Former State player in India with over 20 years coaching experience in New Zealand Premier and Representative cricket.",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    phone: "027 331 4402",
    email: "coach@bopisc.co.nz",
    yearsActive: "6 Years at Club"
  }
];

export const HISTORY_TIMELINE = [
  {
    year: "1958",
    title: "Foundation of BOPISC",
    description: "Founded by pioneer Indian immigrants and cricket enthusiasts in Rotorua to provide a cultural and sporting hub for the community."
  },
  {
    year: "1972",
    title: "Inaugural RCA Championship",
    description: "BOPISC wins its first Senior Rotorua Cricket Association title, establishing the club as a powerhouse in regional cricket."
  },
  {
    year: "1995",
    title: "Smallbone Park Pavilion Opening",
    description: "In partnership with Rotorua District Council, BOPISC constructs its dedicated clubrooms and practice net complex at Smallbone Park."
  },
  {
    year: "2012",
    title: "Bharat Popli Makes First-Class Debut",
    description: "Club prodigy Bharat Popli is selected for Northern Districts, going on to record over 1,000 FC runs in a single Plunket Shield season."
  },
  {
    year: "2021",
    title: "BOPCA Premier T20 Champions",
    description: "BOPISC claims the prestigious Bay of Plenty Cricket Association Premier T20 Cup in Tauranga."
  },
  {
    year: "2025",
    title: "Junior Academy Expansion",
    description: "Over 120 junior boys and girls enroll in BOPISC free skills programs, producing 8 Bay of Plenty representative players."
  },
  {
    year: "2026",
    title: "Digital Era & Franchise Vision",
    description: "Launch of world-class digital platform, overseas pro pathway, and women's cricket initiative."
  }
];
