/**
 * Historical New Year Celebrations Data
 */

export interface HistoricalCelebration {
  id: string;
  year: number;
  city: string;
  country: string;
  countryCode: string;
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  significance: string;
  attendance?: number;
}

export const HISTORICAL_CELEBRATIONS: HistoricalCelebration[] = [
  {
    id: "sydney-2000",
    year: 2000,
    city: "Sydney",
    country: "Australia",
    countryCode: "au",
    title: "Sydney Millennium Celebration",
    description: "Sydney's iconic Harbor Bridge lit up with spectacular fireworks to welcome the new millennium, becoming one of the first major cities to celebrate Y2K.",
    highlights: [
      "First major city to enter the new millennium",
      "Massive fireworks display from the Harbor Bridge",
      "Over 2.5 million spectators in attendance",
      "Global television audience of over 1 billion",
    ],
    imageUrl: "https://images.unsplash.com/photo-1514849302-984523450cf4?w=800",
    significance: "Marked the transition to the 21st century with unprecedented global attention",
    attendance: 2500000,
  },
  {
    id: "nyc-1999",
    year: 1999,
    city: "New York",
    country: "USA",
    countryCode: "us",
    title: "Times Square Millennium Ball Drop",
    description: "The most watched New Year's Eve celebration in history, as Times Square welcomed the year 2000 with enhanced security and global media coverage.",
    highlights: [
      "Enhanced Y2K millennium ball weighing 1,070 pounds",
      "500,000+ people in Times Square",
      "Heightened security due to Y2K concerns",
      "Live performances by major artists",
    ],
    imageUrl: "https://images.unsplash.com/photo-1514845994-1fa99348aee5?w=800",
    significance: "Iconic American tradition watched by millions worldwide during the millennium transition",
    attendance: 500000,
  },
  {
    id: "london-2012",
    year: 2012,
    city: "London",
    country: "UK",
    countryCode: "gb",
    title: "London Olympics Year Celebration",
    description: "London's spectacular fireworks display over the Thames, celebrating the pre-Olympic year with patriotic fervor.",
    highlights: [
      "10-minute fireworks synchronized to music",
      "Big Ben's famous midnight chimes",
      "Olympic-themed celebrations",
      "London Eye centerpiece of the display",
    ],
    imageUrl: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800",
    significance: "Set the stage for London 2012 Olympics with world-class celebration",
    attendance: 250000,
  },
  {
    id: "rio-2016",
    year: 2016,
    city: "Rio de Janeiro",
    country: "Brazil",
    countryCode: "br",
    title: "Copacabana Beach Olympic Celebration",
    description: "Rio's legendary Copacabana Beach hosted millions for New Year's Eve, celebrating the post-Olympics year with Brazilian samba and spectacular fireworks.",
    highlights: [
      "Over 2 million people on Copacabana Beach",
      "Traditional white clothing and flower offerings",
      "15-minute fireworks display over the ocean",
      "Multiple stages with live samba and funk music",
    ],
    imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800",
    significance: "One of the world's largest beach celebrations with unique Brazilian traditions",
    attendance: 2000000,
  },
  {
    id: "dubai-2014",
    year: 2014,
    city: "Dubai",
    country: "UAE",
    countryCode: "ae",
    title: "Burj Khalifa Record-Breaking Display",
    description: "Dubai broke the Guinness World Record for the largest fireworks display, with 500,000 fireworks launched from the world's tallest building.",
    highlights: [
      "Guinness World Record for largest fireworks display",
      "500,000+ fireworks in 6 minutes",
      "Burj Khalifa's LED facade transformed into canvas",
      "Synchronized across multiple locations",
    ],
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    significance: "Set new standards for lavish New Year celebrations in the Middle East",
    attendance: 1000000,
  },
  {
    id: "paris-2000",
    year: 2000,
    city: "Paris",
    country: "France",
    countryCode: "fr",
    title: "Eiffel Tower Millennium Light Show",
    description: "The Eiffel Tower sparkled with 20,000 light bulbs to welcome the millennium, creating an unforgettable spectacle over the Champs-Élysées.",
    highlights: [
      "Eiffel Tower illuminated with 20,000 bulbs",
      "Massive gathering on Champs-Élysées",
      "Countdown at Arc de Triomphe",
      "French champagne toasts across the city",
    ],
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    significance: "Parisian elegance meets millennium celebration with iconic landmarks",
    attendance: 1500000,
  },
  {
    id: "tokyo-2001",
    year: 2001,
    city: "Tokyo",
    country: "Japan",
    countryCode: "jp",
    title: "Shibuya Millennium Recovery",
    description: "Tokyo's first major celebration after Y2K fears, featuring traditional temple bells and modern light displays at Shibuya Crossing.",
    highlights: [
      "108 Buddhist temple bells (Joya no Kane)",
      "Shibuya Crossing mass gathering",
      "Traditional hatsumode (first shrine visit)",
      "Modern LED displays in Shinjuku",
    ],
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    significance: "Blend of ancient Japanese traditions with cutting-edge Tokyo modernity",
    attendance: 500000,
  },
  {
    id: "edinburgh-2018",
    year: 2018,
    city: "Edinburgh",
    country: "Scotland",
    countryCode: "gb-sct",
    title: "Hogmanay Street Party",
    description: "Scotland's legendary three-day Hogmanay festival featuring torchlight processions, concerts, and midnight fireworks from Edinburgh Castle.",
    highlights: [
      "Three-day Hogmanay festival",
      "Torchlight procession through Old Town",
      "Fireworks from Edinburgh Castle",
      "Traditional ceilidh dancing",
    ],
    imageUrl: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800",
    significance: "One of the world's longest and most unique New Year celebrations",
    attendance: 150000,
  },
  {
    id: "hong-kong-2015",
    year: 2015,
    city: "Hong Kong",
    country: "China",
    countryCode: "hk",
    title: "Victoria Harbor Spectacular",
    description: "Hong Kong's Victoria Harbor hosted a synchronized fireworks and light show across the iconic skyline, combining Eastern and Western celebration styles.",
    highlights: [
      "Synchronized harbor-wide fireworks",
      "Symphony of Lights show enhanced",
      "Countdown at ICC Tower",
      "Traditional Chinese celebrations in temples",
    ],
    imageUrl: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800",
    significance: "East meets West in spectacular harbor celebration",
    attendance: 400000,
  },
  {
    id: "berlin-1990",
    year: 1990,
    city: "Berlin",
    country: "Germany",
    countryCode: "de",
    title: "First Unified Berlin Celebration",
    description: "The first New Year's Eve after the fall of the Berlin Wall, symbolizing German reunification and European unity.",
    highlights: [
      "First celebration after Berlin Wall fall",
      "Brandenburg Gate open to all",
      "Symbol of German reunification",
      "Massive gathering at Pariser Platz",
    ],
    imageUrl: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800",
    significance: "Historic celebration marking the end of Cold War division",
    attendance: 1000000,
  },
  {
    id: "singapore-2010",
    year: 2010,
    city: "Singapore",
    country: "Singapore",
    countryCode: "sg",
    title: "Marina Bay Countdown",
    description: "Singapore's Marina Bay became the focal point for a lavish celebration featuring fireworks, light shows, and performances on the bay.",
    highlights: [
      "Marina Bay Sands grand opening year",
      "8-minute fireworks display",
      "Light and water show integration",
      "Multiple performance stages",
    ],
    imageUrl: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800",
    significance: "Showcased Singapore's transformation into a global celebration destination",
    attendance: 300000,
  },
  {
    id: "moscow-2000",
    year: 2000,
    city: "Moscow",
    country: "Russia",
    countryCode: "ru",
    title: "Red Square Millennium",
    description: "Moscow's Red Square hosted a grand millennium celebration with fireworks, performances, and the famous Kremlin clock chimes.",
    highlights: [
      "Red Square opened for public celebration",
      "Kremlin clock midnight chimes",
      "Sub-zero temperature didn't deter crowds",
      "Traditional Russian entertainment",
    ],
    imageUrl: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?w=800",
    significance: "Russia's emergence into the new millennium with optimism",
    attendance: 200000,
  },
];

/**
 * Get celebrations by decade
 */
export function getCelebrationsByDecade(startYear: number) {
  return HISTORICAL_CELEBRATIONS.filter(
    (c) => c.year >= startYear && c.year < startYear + 10
  );
}

/**
 * Get celebrations by city
 */
export function getCelebrationsByCity(city: string) {
  return HISTORICAL_CELEBRATIONS.filter((c) => c.city === city);
}

/**
 * Get most attended celebrations
 */
export function getTopCelebrations(limit = 5) {
  return [...HISTORICAL_CELEBRATIONS]
    .filter((c) => c.attendance)
    .sort((a, b) => (b.attendance || 0) - (a.attendance || 0))
    .slice(0, limit);
}

/**
 * Get all unique cities
 */
export function getAllCities() {
  return [...new Set(HISTORICAL_CELEBRATIONS.map((c) => c.city))];
}
