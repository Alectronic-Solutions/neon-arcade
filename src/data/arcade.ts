export interface PartyPackage {
  id: string
  name: string
  tagline: string
  tier: 'player1' | 'high-roller' | 'royalty'
  priceFlat: number
  pricePerGuest: number
  minGuests: number
  maxGuests: number
  durationHours: number
  tokensPerGuest: number
  foodInclusions: string[]
  perks: string[]
  featured: boolean
  depositPercent: number
}

export interface Game {
  id: string
  name: string
  kind: string
  players: string
  line: string
  color: string
  /** Left half of a 12 by 10 pixel drawing. The right half is its mirror image. */
  art: string[]
}

export interface DaySchedule {
  day: string
  regularOpen: string
  regularClose: string
  privateAvailable: boolean
  privateWindow?: { start: string; end: string }
}

export interface FaqItem {
  question: string
  answer: string
}

export const partyPackages: PartyPackage[] = [
  {
    id: 'player1',
    name: 'Player 1',
    tagline: 'Two easy hours, a slice each and plenty of tokens.',
    tier: 'player1',
    priceFlat: 0,
    pricePerGuest: 18,
    minGuests: 10,
    maxGuests: 40,
    durationHours: 2,
    tokensPerGuest: 200,
    foodInclusions: [
      'One pizza slice per guest',
      'Soft drink per guest',
      'Birthday cake plating (BYO cake)',
    ],
    perks: [
      'Reserved cabinet section',
      'Party host check-in at arrival',
      'Token bundle distributed at door',
      'Printed guest wristbands',
    ],
    featured: false,
    depositPercent: 25,
  },
  {
    id: 'high-roller',
    name: 'High Roller',
    tagline: 'Your own section, twice the tokens and a host who stays with you.',
    tier: 'high-roller',
    priceFlat: 0,
    pricePerGuest: 32,
    minGuests: 20,
    maxGuests: 80,
    durationHours: 3,
    tokensPerGuest: 400,
    foodInclusions: [
      'Full pizza pie per 8 guests',
      'Pitcher of soft drinks or lemonade per table',
      'Dessert platter: brownies, cookies, rice crispy treats',
      'Birthday cake plating (BYO cake)',
    ],
    perks: [
      'Dedicated party host assigned to your group',
      'Reserved section with signage',
      '50 bonus tokens per guest',
      'Priority access to all cabinets',
      'Complimentary birthday photo printout',
      'Your own score board',
    ],
    featured: true,
    depositPercent: 30,
  },
  {
    id: 'royalty',
    name: 'Arcade Royalty',
    tagline: 'The whole building. Every cabinet, doors closed to the public.',
    tier: 'royalty',
    priceFlat: 1800,
    pricePerGuest: 24,
    minGuests: 50,
    maxGuests: 150,
    durationHours: 5,
    tokensPerGuest: 600,
    foodInclusions: [
      'Catered pizza: unlimited pies, rotating specialty options',
      'Slider and wing station for the full event',
      'Open soft bar: sodas, juices, lemonade, sparkling water',
      'Dessert tower with a cake made for you',
      'Dedicated catering staff on-site',
    ],
    perks: [
      'The whole venue, closed to the public',
      'VIP host team (1 host per 25 guests)',
      'Event signs and wristbands with your name',
      'Token bundle loaded onto reusable arcade cards',
      'Plug your own music into the DJ booth',
      'Dedicated parking block reserved in adjacent garage',
      'Event recap photo package delivered within 72 hours',
    ],
    featured: false,
    depositPercent: 20,
  },
]

/** Twelve games made up for this demo. The floor has two of each, so 24 cabinets. */
export const games: Game[] = [
  { id: "comet-janitor", name: "Comet Janitor", kind: "Catch and sweep", players: "1 player", line: "Space is filthy. Somebody has to clean it up.", color: "#00F0FF", art: [".....#", "....##", "....##", "...###", "...#.#", "...###", "..####", ".#####", ".#.###", "....##"] },
  { id: "crab-nebula", name: "Crab Nebula", kind: "Shooter", players: "2 players", line: "They only move sideways. There are a lot of them.", color: "#FF4FA3", art: ["##....", "#.#..#", "##.###", ".#####", ".##.##", ".#####", "..####", ".#.###", "#..#..", "...#.."] },
  { id: "mantis-fist", name: "Mantis Fist", kind: "Fighting", players: "2 players", line: "Eight fighters. One of them is a mantis, and it isn't fair.", color: "#39FF88", art: [".#....", "..#...", "...###", "..####", ".##.##", ".#####", "..####", "#..###", ".#..##", "..#..#"] },
  { id: "last-bus-home", name: "Last Bus Home", kind: "Driving", players: "1 player", line: "A real steering wheel, a full bus and eleven minutes to midnight.", color: "#FFE600", art: [".#####", ".#....", ".#....", ".#....", ".#####", ".#####", ".#..##", ".#####", ".#####", "..##.."] },
  { id: "turnip-siege", name: "Turnip Siege", kind: "Strategy", players: "4 players", line: "Hold the garden wall. The rabbits have ladders now.", color: "#C79BFF", art: ["...#.#", "..##.#", "...###", "..####", ".#####", ".#####", ".#####", "..####", "....##", ".....#"] },
  { id: "ghost-tenant", name: "Ghost Tenant", kind: "Maze", players: "1 player", line: "You are the ghost. The new owners will not leave.", color: "#9FE8FF", art: ["...###", "..####", ".#####", ".#..##", ".#..##", ".#####", ".#####", ".#####", ".#####", ".#.##."] },
  { id: "deep-fry", name: "Deep Fry", kind: "Reaction", players: "2 players", line: "Six baskets, one pair of hands and a dinner rush.", color: "#FF9A3D", art: [".#.#.#", ".#.#.#", ".#.#.#", ".#.#.#", ".#####", ".#####", "..####", "..####", "..####", "..####"] },
  { id: "night-owl", name: "Night Owl Courier", kind: "Side scroller", players: "1 player", line: "Deliver the mail before sunrise. Mind the power lines.", color: "#00F0FF", art: [".#....", ".##..#", ".#####", ".#..##", ".#..#.", ".#####", "..####", "..####", "...###", "...#.."] },
  { id: "step-riot", name: "Step Riot", kind: "Dancing", players: "2 players", line: "Four arrows, loud speakers and nowhere to hide.", color: "#FF4FA3", art: [".....#", "....##", "...###", "..####", ".#####", "....##", "....##", "....##", "....##", "....##"] },
  { id: "gutterball", name: "Gutterball", kind: "Trackball bowling", players: "4 players", line: "Spin the big ball. Blame the cabinet.", color: "#39FF88", art: ["....##", "....##", "....##", ".....#", "....##", "...###", "...###", "...###", "...###", "....##"] },
  { id: "haunted-laundromat", name: "Haunted Laundromat", kind: "Pinball", players: "4 players", line: "Three balls in the dryer and a sock that locks the gate.", color: "#C79BFF", art: [".#####", ".#.###", ".#####", ".###..", ".##...", ".##...", ".##...", ".###..", ".#####", ".#####"] },
  { id: "paper-dragon", name: "Paper Dragon", kind: "Team brawler", players: "4 players", line: "Four players inside one dragon. Someone has to be the back legs.", color: "#FFE600", art: ["#....#", "##...#", ".##.##", "..####", "..#.##", "..####", "...###", "....##", "...##.", "..#..."] },
]

export const partyClock: { at: string; title: string; text: string }[] = [
  { at: '0:00', title: 'Your host is at the door', text: 'Wristbands go on and every guest gets 450 tokens: 400 in the package and 50 on top.' },
  { at: '0:10', title: 'Everybody plays', text: 'Your section has its own sign and its own score board. Your host adds the names.' },
  { at: '1:15', title: 'Pizza lands', text: 'One whole pie for every 8 guests, with pitchers of soft drinks or lemonade on each table.' },
  { at: '1:50', title: 'Cake', text: 'Bring your own. We light it, cut it and plate it, and the dessert platter comes out too.' },
  { at: '2:05', title: 'Back to the cabinets', text: 'This is when the parents start playing.' },
  { at: '2:50', title: 'Final scores', text: 'Your host reads out the board and prints a group photo to take home.' },
]

export const faqItems: FaqItem[] = [
  {
    question: 'How much does it cost to book a private party at Neon Arcade?',
    answer:
      "Player 1 starts at $18 per guest for a 2-hour block (10 to 40 guests). High Roller runs $32 per guest for 3 hours (20 to 80 guests). Arcade Royalty, our full-venue buyout, is a $1,800 flat rate plus $24 per guest for 5 hours and up to 150 guests. All three tiers include a token bundle, food, and a dedicated party host.",
  },
  {
    question: 'How many guests can Neon Arcade host?',
    answer:
      'From 10 guests up to 150. Over 80 guests means taking the whole venue.',
  },
  {
    question: 'How much is the deposit, and is it refundable?',
    answer:
      'Player 1 is 25%, High Roller 30% and Arcade Royalty 20% of the estimate. It holds your date. Deposits are non-refundable within 14 days of the event date.',
  },
  {
    question: 'Can I book a private event outside of regular arcade hours?',
    answer:
      'That is when private parties happen. Monday to Thursday they run between 10 AM and 3 PM, Saturday 10 AM to noon and Sunday noon to 4 PM. Friday is walk-in play only.',
  },
  {
    question: 'Is parking available at Neon Arcade?',
    answer:
      'Yes. There is a garage right next door, with the entrance on 4th St.',
  },
  {
    question: 'What is included in the token bundles and food packages?',
    answer:
      'Every package includes a per-guest token bundle for free play across all cabinets, ranging from 200 tokens per guest on Player 1 up to 600 tokens per guest on Arcade Royalty. Food ranges from a pizza slice and soft drink per guest on Player 1 to full catered pizza, a slider and wing station, and an open soft bar on Arcade Royalty.',
  },
]

export const operatingHours: DaySchedule[] = [
  {
    day: 'Monday',
    regularOpen: '3:00 PM',
    regularClose: '10:00 PM',
    privateAvailable: true,
    privateWindow: { start: '10:00 AM', end: '3:00 PM' },
  },
  {
    day: 'Tuesday',
    regularOpen: '3:00 PM',
    regularClose: '10:00 PM',
    privateAvailable: true,
    privateWindow: { start: '10:00 AM', end: '3:00 PM' },
  },
  {
    day: 'Wednesday',
    regularOpen: '3:00 PM',
    regularClose: '10:00 PM',
    privateAvailable: true,
    privateWindow: { start: '10:00 AM', end: '3:00 PM' },
  },
  {
    day: 'Thursday',
    regularOpen: '3:00 PM',
    regularClose: '10:00 PM',
    privateAvailable: true,
    privateWindow: { start: '10:00 AM', end: '3:00 PM' },
  },
  {
    day: 'Friday',
    regularOpen: '3:00 PM',
    regularClose: '12:00 AM',
    privateAvailable: false,
  },
  {
    day: 'Saturday',
    regularOpen: '12:00 PM',
    regularClose: '12:00 AM',
    privateAvailable: true,
    privateWindow: { start: '10:00 AM', end: '12:00 PM' },
  },
  {
    day: 'Sunday',
    regularOpen: '12:00 PM',
    regularClose: '9:00 PM',
    privateAvailable: true,
    privateWindow: { start: '12:00 PM', end: '4:00 PM' },
  },
]
