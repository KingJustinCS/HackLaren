export type TicketTier = {
  id: string;
  name: string;
  price: number;
  currency: string;
  availability: 'Available' | 'Limited' | 'Sold Out';
  perks: string[];
};

export type EventItem = {
  id: string;
  title: string;
  tagline: string;
  category: 'Trending' | 'Fan Favorite' | 'Chill' | 'Niche';
  tags: string[];
  startTime: string;
  endTime: string;
  venue: string;
  city: string;
  description: string;
  heroColor: string;
  heroAccent: string;
  hypeScore: number;
  cover: string;
  metrics: {
    views: number;
    buyers: number;
    recency: number;
  };
  tiers: TicketTier[];
};

export const events: EventItem[] = [
  {
    id: 'twice-ready-manila',
    title: 'TWICE · Ready To Be in Manila',
    tagline: 'Twice returns with a stadium-scale encore set.',
    category: 'Trending',
    tags: ['K-Pop', 'Arena', 'Encore'],
    startTime: '2025-03-22T11:30:00Z',
    endTime: '2025-03-22T16:30:00Z',
    venue: 'Philippine Arena',
    city: 'Bulacan',
    description:
      'A full-scale production featuring the latest Ready To Be setlist, solo stages, and VCR moments crafted for ONCE PH.',
    heroColor: '#1b2357',
    heroAccent: '#ffd0f7',
    hypeScore: 96,
    cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    metrics: {
      views: 5200,
      buyers: 1800,
      recency: 0.92,
    },
    tiers: [
      {
        id: 'twice-vip-soundcheck',
        name: 'VIP Soundcheck',
        price: 15800,
        currency: 'PHP',
        availability: 'Limited',
        perks: ['Soundcheck access', 'VIP queue', 'Commemorative lanyard'],
      },
      {
        id: 'twice-lower-box',
        name: 'Lower Box A',
        price: 9450,
        currency: 'PHP',
        availability: 'Available',
        perks: ['Lower box seating', 'Digital pass', 'Merch pre-order window'],
      },
    ],
  },
  {
    id: 'blackpink-born-pink',
    title: 'BLACKPINK · Born Pink Encore Manila',
    tagline: 'Fireworks, drones, and live band arrangements.',
    category: 'Fan Favorite',
    tags: ['K-Pop', 'Encore', 'Live Band'],
    startTime: '2025-04-05T11:00:00Z',
    endTime: '2025-04-05T16:00:00Z',
    venue: 'Rizal Memorial Stadium',
    city: 'Manila',
    description:
      'Massive production with pyros, drones, and refreshed Born Pink set highlights “The Girls”, “Typa Girl”, and solo remixes.',
    heroColor: '#2f0b22',
    heroAccent: '#ffa8c9',
    hypeScore: 90,
    cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    metrics: {
      views: 4100,
      buyers: 1500,
      recency: 0.88,
    },
    tiers: [
      {
        id: 'blackpink-vip',
        name: 'VIP Blink Pit',
        price: 17250,
        currency: 'PHP',
        availability: 'Limited',
        perks: ['Standing pit', 'Early entry', 'Holographic badge'],
      },
      {
        id: 'blackpink-upper-box',
        name: 'Upper Box Premium',
        price: 7850,
        currency: 'PHP',
        availability: 'Available',
        perks: ['Reserved seating', 'Official lightstick rental', 'QR pass'],
      },
    ],
  },
  {
    id: 'sb19-homecoming',
    title: 'SB19 · PAGTATAG! Homecoming',
    tagline: 'Live orchestra collabs and hometown medleys.',
    category: 'Chill',
    tags: ['P-Pop', 'Homecoming', 'Fan Meet'],
    startTime: '2025-02-15T10:00:00Z',
    endTime: '2025-02-15T15:00:00Z',
    venue: 'Smart Araneta Coliseum',
    city: 'Quezon City',
    description:
      'A once-off homecoming where SB19 blends orchestra arrangements with stripped-down acoustic takes of PAGTATAG! tracks.',
    heroColor: '#14322f',
    heroAccent: '#aad4ff',
    hypeScore: 82,
    cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    metrics: {
      views: 2500,
      buyers: 820,
      recency: 0.74,
    },
    tiers: [
      {
        id: 'sb19-fan-zone',
        name: 'Fan Zone',
        price: 6850,
        currency: 'PHP',
        availability: 'Limited',
        perks: ['Fan interactions', 'Signed postcard', 'Soundcheck livestream'],
      },
      {
        id: 'sb19-loge',
        name: 'Loge Seats',
        price: 4550,
        currency: 'PHP',
        availability: 'Available',
        perks: ['Reserved seating', 'Digital merch pack'],
      },
    ],
  },
  {
    id: 'headintheclouds-mnl',
    title: 'Head In The Clouds Manila',
    tagline: '88rising’s Manila stop with surprise guests.',
    category: 'Niche',
    tags: ['Festival', 'Global', 'Collab'],
    startTime: '2025-05-18T08:00:00Z',
    endTime: '2025-05-18T17:00:00Z',
    venue: 'Circuit Makati Events Ground',
    city: 'Makati',
    description:
      'Day-to-night festival featuring Rich Brian, NIKI, XG, and PH special stages. Expect food village collabs and art booths.',
    heroColor: '#201f48',
    heroAccent: '#8ef1ff',
    hypeScore: 75,
    cover: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80',
    metrics: {
      views: 1900,
      buyers: 640,
      recency: 0.69,
    },
    tiers: [
      {
        id: 'hitc-ga',
        name: 'GA Festival Pass',
        price: 4950,
        currency: 'PHP',
        availability: 'Available',
        perks: ['All stages', 'QR wallet', 'Merch pre-order'],
      },
      {
        id: 'hitc-skydeck',
        name: 'Sky Deck',
        price: 11250,
        currency: 'PHP',
        availability: 'Limited',
        perks: ['Viewing deck', 'Complimentary drinks', 'Artist Q&A stream'],
      },
    ],
  },
];

export const getEventById = (id: string) => events.find((event) => event.id === id);

export const formatEventDate = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const hypeLabelCopy: Record<EventItem['category'], string> = {
  Trending: 'Pacing high on views and share velocity.',
  'Fan Favorite': 'Top satisfaction scores with repeat buyers.',
  Chill: 'Low-key pacing, curated for slow moments.',
  Niche: 'Limited-run experience for insiders.',
};

