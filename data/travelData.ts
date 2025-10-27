export type TravelStyle = 'culture' | 'adventure' | 'relaxation' | 'food' | 'nature';

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  image: string;
  description: string;
  highlights: string[];
  bestTime: string;
  style: TravelStyle;
}

export interface JourneyDay {
  day: string;
  title: string;
  description: string;
}

export interface Journey {
  id: string;
  title: string;
  duration: string;
  regions: string[];
  summary: string;
  days: JourneyDay[];
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TravelFaq {
  id: string;
  question: string;
  answer: string;
}

export const regions = ['All', 'Europe', 'Asia', 'Africa', 'Americas', 'Oceania', 'Middle East'];

export const travelStyles: { id: TravelStyle; label: string }[] = [
  { id: 'culture', label: 'Culture & History' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'relaxation', label: 'Relax & Wellness' },
  { id: 'food', label: 'Food & Drink' },
  { id: 'nature', label: 'Nature & Wildlife' }
];

export const destinations: Destination[] = [
  {
    id: 'kyoto-sakura-trail',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    image: '/images/kyoto.svg',
    description:
      'A poetic blend of ancient temples, tea culture, and seasonal beauty. Kyoto rewards the curious traveler with intimate rituals and timeless craftsmanship.',
    highlights: ['Tea ceremony with a local host', 'Fushimi Inari sunrise hike', 'Gion district night walk'],
    bestTime: 'March - May & October - November',
    style: 'culture'
  },
  {
    id: 'lisbon-coastal-colors',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    image: '/images/lisbon.svg',
    description:
      'A sun-kissed capital where pastel façades meet Atlantic breezes. Lisbon charms with soulful fado, creative cuisine, and day trips to fairytale palaces.',
    highlights: ['Tram 28 heritage ride', 'Pastel de nata baking workshop', 'Day trip to Sintra & Cascais'],
    bestTime: 'April - June & September - October',
    style: 'food'
  },
  {
    id: 'cape-town-coastline',
    name: 'Cape Town',
    country: 'South Africa',
    region: 'Africa',
    image: '/images/capetown.svg',
    description:
      'Wild coastlines, dramatic mountains, and vibrant neighborhoods collide in this adventure playground at the southern tip of Africa.',
    highlights: ['Table Mountain sunset cableway', 'Penguins at Boulders Beach', 'Cape Winelands tasting route'],
    bestTime: 'November - March',
    style: 'adventure'
  },
  {
    id: 'patagonia-expedition',
    name: 'Patagonia',
    country: 'Chile & Argentina',
    region: 'Americas',
    image: '/images/patagonia.svg',
    description:
      'Glacier-carved valleys and turquoise lakes define Patagonia’s otherworldly landscapes. Trek through remote wilderness with expert naturalist guides.',
    highlights: ['W Trek in Torres del Paine', 'Perito Moreno Glacier navigation', 'Estancia stay with gauchos'],
    bestTime: 'October - April',
    style: 'nature'
  },
  {
    id: 'amalfi-coastline',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Europe',
    image: '/images/amalfi.svg',
    description:
      'A cliffside dream of fragrant lemon groves, seaside trattorie, and pastel villages clinging to the Mediterranean. Sail, sip, and stroll la dolce vita.',
    highlights: ['Sunset cruise from Positano', 'Private limoncello tasting', 'Ravello Ravello Festival evening'],
    bestTime: 'May - September',
    style: 'relaxation'
  },
  {
    id: 'oman-desert-charm',
    name: 'Oman',
    country: 'Sultanate of Oman',
    region: 'Middle East',
    image: '/images/oman.svg',
    description:
      'Golden deserts, wadis brimming with turquoise pools, and a hospitality culture rooted in centuries of seafaring history.',
    highlights: ['Empty Quarter glamping', 'Nizwa souq discovery', 'Snorkeling day in the Daymaniyat Islands'],
    bestTime: 'October - April',
    style: 'culture'
  }
];

export const journeys: Journey[] = [
  {
    id: 'japan-cultural-sojourn',
    title: 'Japan Cultural Sojourn',
    duration: '12 days',
    regions: ['Tokyo', 'Hakone', 'Kyoto', 'Naoshima'],
    summary:
      'Balance cutting-edge cityscapes with meditative countryside escapes on a meticulously paced journey across Japan’s main island.',
    days: [
      {
        day: 'Days 1-3',
        title: 'Neon Metropolis & Flavor Journeys',
        description: 'Immerse in Tokyo’s neighborhoods, savor izakaya hopping, and explore artisan coffee spots with a local guide.'
      },
      {
        day: 'Days 4-6',
        title: 'Onsen Retreat in Hakone',
        description: 'Ride the Romancecar, soak in volcanic hot springs, and cruise Lake Ashi beneath a view of Mount Fuji.'
      },
      {
        day: 'Days 7-10',
        title: 'Kyoto Timeless Traditions',
        description: 'Private temple visits, garden meditation, and kaiseki dining hosted by a tea master in the Gion district.'
      },
      {
        day: 'Days 11-12',
        title: 'Art Island Finale',
        description: 'Ferry to Naoshima for contemporary art museums, architecture tours, and seaside cycling routes.'
      }
    ]
  },
  {
    id: 'peru-andes-adventure',
    title: 'Peru Andes & Amazon Adventure',
    duration: '10 days',
    regions: ['Sacred Valley', 'Cusco', 'Machu Picchu', 'Amazon Basin'],
    summary:
      'Traverse vibrant Andean markets before descending into a biodiverse jungle lodge with naturalist-led expeditions.',
    days: [
      {
        day: 'Days 1-3',
        title: 'Sacred Valley Slow Travel',
        description: 'Meet local weaving cooperatives, raft the Urubamba River, and picnic among terraced farmland.'
      },
      {
        day: 'Days 4-5',
        title: 'Cusco Culture & Cuisine',
        description: 'Hands-on Peruvian cooking classes and guided walks through Incan and colonial heritage sites.'
      },
      {
        day: 'Days 6-7',
        title: 'Sunrise at Machu Picchu',
        description: 'Sunrise entry paired with expert archaeologist insights and exploration of hidden mountain trails.'
      },
      {
        day: 'Days 8-10',
        title: 'Amazon Conservation Stay',
        description: 'Glide along oxbow lakes, spot macaws, and participate in reforestation initiatives with local biologists.'
      }
    ]
  },
  {
    id: 'mediterranean-sailing-escape',
    title: 'Mediterranean Sailing Escape',
    duration: '8 days',
    regions: ['Amalfi', 'Capri', 'Aeolian Islands'],
    summary:
      'Island-hop a private catamaran with a skipper-chef duo delivering seasonal coastal cuisine and hidden coves.',
    days: [
      {
        day: 'Days 1-2',
        title: 'Amalfi Aperitivo Arrival',
        description: 'Sunset sailings past Positano with limoncello tastings and live mandolin serenades on deck.'
      },
      {
        day: 'Days 3-5',
        title: 'Volcanic Island Discovery',
        description: 'Anchor off Stromboli for moonlit volcano hikes and snorkel above vibrant coral reefs near Panarea.'
      },
      {
        day: 'Days 6-8',
        title: 'Capri Chic Finale',
        description: 'Spa day in Capri, designer shopping, and candlelit grotto dinner curated by a Michelin-trained chef.'
      }
    ]
  }
];

export const insights: Insight[] = [
  {
    id: 'seasonality',
    title: 'Navigate Peak Seasons Gracefully',
    description:
      'We monitor global events, climate data, and festival calendars to time your trip when crowds thin yet culture thrives.',
    icon: '🗓️'
  },
  {
    id: 'local-experts',
    title: 'Connect With Trusted Local Experts',
    description:
      'From artisan surfboard shapers in Lisbon to Maasai conservationists in Kenya, our network opens doors beyond guidebooks.',
    icon: '🧭'
  },
  {
    id: 'wellness',
    title: 'Design Restorative Travel Rituals',
    description:
      'Balance ambitious itineraries with thermal spa days, mindful movement, and nourishing dining moments collected en route.',
    icon: '🌿'
  },
  {
    id: 'impact',
    title: 'Leave a Positive Footprint',
    description:
      'We carefully vet partners for community impact, carbon stewardship, and wildlife protection so every journey gives back.',
    icon: '🌍'
  }
];

export const faqs: TravelFaq[] = [
  {
    id: 'customization',
    question: 'How personalized are the itineraries?',
    answer:
      'Every journey begins with a consultation to understand your travel rhythm, interests, and comfort level. From there we craft day-by-day experiences tailored to you, layering in surprise upgrades along the way.'
  },
  {
    id: 'safety',
    question: 'What safety measures do you consider?',
    answer:
      'We monitor real-time travel advisories, collaborate with vetted operators, and provide 24/7 concierge support. You receive a digital briefing with local etiquette, medical resources, and contingency plans before departure.'
  },
  {
    id: 'sustainability',
    question: 'Do you support sustainable travel?',
    answer:
      'Absolutely. We prioritize low-impact lodging, carbon-balanced transportation, and community-led experiences. A portion of proceeds funds conservation initiatives in each destination.'
  },
  {
    id: 'booking',
    question: 'Can you assist with flights and visas?',
    answer:
      'Our travel designers handle end-to-end logistics including premium flight routing, seat selection, and visa processing support so you can focus on the experience.'
  }
];
