/**
 * New Year Traditions from Around the World
 */

export interface Tradition {
  id: string;
  country: string;
  countryCode: string;
  emoji: string;
  title: string;
  description: string;
  details: string[];
  symbolism: string;
  continent: "Asia" | "Europe" | "Americas" | "Oceania" | "Africa";
}

export const TRADITIONS: Tradition[] = [
  {
    id: "spain",
    country: "Spain",
    countryCode: "es",
    emoji: "🇪🇸",
    title: "12 Grapes at Midnight",
    description: "Spaniards eat 12 grapes at the stroke of midnight, one for each bell chime.",
    details: [
      "Each grape represents good luck for one month of the coming year",
      "The tradition dates back to 1909",
      "People gather at Puerta del Sol in Madrid to participate",
      "Must eat all 12 grapes before the last bell chime ends",
    ],
    symbolism: "Prosperity and good fortune for each month ahead",
    continent: "Europe",
  },
  {
    id: "japan",
    country: "Japan",
    countryCode: "jp",
    emoji: "🇯🇵",
    title: "Joya no Kane - 108 Bell Rings",
    description: "Buddhist temples ring bells 108 times to cleanse sins and welcome the new year.",
    details: [
      "The 108 rings represent the 108 earthly desires in Buddhist belief",
      "Bells start ringing just before midnight and finish after midnight",
      "Families eat toshikoshi soba (year-crossing noodles) for longevity",
      "First shrine visit of the year is called Hatsumode",
    ],
    symbolism: "Purification from worldly desires and sins",
    continent: "Asia",
  },
  {
    id: "brazil",
    country: "Brazil",
    countryCode: "br",
    emoji: "🇧🇷",
    title: "White Clothes & Ocean Offerings",
    description: "Brazilians wear white clothes and jump over seven waves while making wishes.",
    details: [
      "White symbolizes peace and good luck",
      "Flowers and small boats are offered to Yemanjá, goddess of the sea",
      "Each wave jumped represents one wish for the new year",
      "Copacabana Beach in Rio hosts one of the world's largest celebrations",
    ],
    symbolism: "Renewal, peace, and blessings from the ocean deity",
    continent: "Americas",
  },
  {
    id: "denmark",
    country: "Denmark",
    countryCode: "dk",
    emoji: "🇩🇰",
    title: "Smashing Plates",
    description: "Danes throw old plates and glasses at friends' doors as a sign of affection.",
    details: [
      "More broken dishes at your door = more friends and good luck",
      "People save old or chipped plates throughout the year",
      "Also involves jumping off chairs at midnight to 'leap' into the new year",
      "The tradition symbolizes letting go of the past",
    ],
    symbolism: "Friendship, leaving behind the old, and welcoming the new",
    continent: "Europe",
  },
  {
    id: "scotland",
    country: "Scotland",
    countryCode: "gb-sct",
    emoji: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    title: "Hogmanay - First-Footing",
    description: "The first person to enter a home after midnight brings gifts and good fortune.",
    details: [
      "Traditionally, a tall, dark-haired man is considered the luckiest first-footer",
      "Gifts include coal (warmth), shortbread (food), and whisky (good cheer)",
      "Edinburgh's Hogmanay is a multi-day celebration",
      "Fire festivals and torchlight processions are common",
    ],
    symbolism: "Hospitality, warmth, and prosperity for the household",
    continent: "Europe",
  },
  {
    id: "chile",
    country: "Chile",
    countryCode: "cl",
    emoji: "🇨🇱",
    title: "Valparaíso Fireworks & New Year Traditions",
    description: "Chile's New Year is celebrated with spectacular fireworks in Valparaíso, one of the world's largest pyrotechnic shows.",
    details: [
      "Valparaíso's harbor fireworks are watched by thousands from the hills",
      "Chileans gather on beaches and hilltops (cerros) with families",
      "Traditional foods include empanadas and chicha de uva",
      "The celebration lasts until dawn with music and dancing",
    ],
    symbolism: "National identity, unity, and cultural pride",
    continent: "Americas",
  },
  {
    id: "philippines",
    country: "Philippines",
    countryCode: "ph",
    emoji: "🇵🇭",
    title: "Round Shapes & Loud Noises",
    description: "Filipinos display round fruits and make loud noises to drive away evil spirits.",
    details: [
      "12 round fruits represent prosperity for 12 months",
      "Coins are carried in pockets and shaken for wealth",
      "Fireworks and horns create noise to scare away bad luck",
      "Wearing polka dots is considered lucky",
    ],
    symbolism: "Prosperity, abundance, and protection from evil",
    continent: "Asia",
  },
  {
    id: "greece",
    country: "Greece",
    countryCode: "gr",
    emoji: "🇬🇷",
    title: "Smashing Pomegranates",
    description: "Greeks smash pomegranates on their doorsteps for good luck and abundance.",
    details: [
      "The more seeds that scatter, the more luck for the year",
      "Pomegranates symbolize fertility, prosperity, and good fortune",
      "Vasilopita (St. Basil's cake) contains a hidden coin",
      "Whoever finds the coin will have extra luck",
    ],
    symbolism: "Abundance, fertility, and prosperity",
    continent: "Europe",
  },
  {
    id: "south-africa",
    country: "South Africa",
    countryCode: "za",
    emoji: "🇿🇦",
    title: "Furniture Out the Window",
    description: "In Johannesburg, people throw old furniture out of windows to symbolize new beginnings.",
    details: [
      "Represents throwing out the old to make room for the new",
      "Mainly practiced in certain neighborhoods of Johannesburg",
      "Fireworks and street parties are common",
      "Cape Town celebrates with concerts and harbor fireworks",
    ],
    symbolism: "Renewal, fresh starts, and letting go of the past",
    continent: "Africa",
  },
  {
    id: "colombia",
    country: "Colombia",
    countryCode: "co",
    emoji: "🇨🇴",
    title: "Running with Empty Suitcases",
    description: "Colombians run around the block with empty suitcases to ensure travel in the new year.",
    details: [
      "The faster you run, the more places you'll visit",
      "Yellow underwear is worn for good luck and happiness",
      "Burning 'Año Viejo' puppets represents burning away the old year",
      "Lentils are eaten for prosperity and abundance",
    ],
    symbolism: "Adventure, travel, and new experiences",
    continent: "Americas",
  },
  {
    id: "italy",
    country: "Italy",
    countryCode: "it",
    emoji: "🇮🇹",
    title: "Red Underwear & Lentils",
    description: "Italians wear red underwear for love and eat lentils for wealth.",
    details: [
      "Red (rosso) underwear must be new and gifted by someone",
      "Lentils resemble coins and symbolize money",
      "Throwing old items out the window to symbolize renewal",
      "Midnight kiss under mistletoe for lasting love",
    ],
    symbolism: "Love, passion, and financial prosperity",
    continent: "Europe",
  },
  {
    id: "russia",
    country: "Russia",
    countryCode: "ru",
    emoji: "🇷🇺",
    title: "Write a Wish, Burn It, Drink the Ashes",
    description: "Russians write wishes on paper, burn them, mix the ashes with champagne, and drink it.",
    details: [
      "Must complete the ritual before the clock finishes striking 12",
      "Ded Moroz (Grandfather Frost) and Snegurochka bring gifts",
      "Celebration continues for days with festive meals",
      "Olivier salad is a traditional New Year's dish",
    ],
    symbolism: "Making wishes come true through commitment and belief",
    continent: "Europe",
  },
  {
    id: "mexico",
    country: "Mexico",
    countryCode: "mx",
    emoji: "🇲🇽",
    title: "Colored Underwear for Different Wishes",
    description: "Mexicans choose underwear color based on their wishes: red for love, yellow for money, white for peace.",
    details: [
      "Red brings passion and romance",
      "Yellow attracts money and success",
      "White ensures peace and harmony",
      "Green promotes health and well-being",
    ],
    symbolism: "Manifesting specific desires through symbolic colors",
    continent: "Americas",
  },
  {
    id: "estonia",
    country: "Estonia",
    countryCode: "ee",
    emoji: "🇪🇪",
    title: "Eating Seven Times",
    description: "Estonians eat seven, nine, or twelve times on New Year's Eve for strength and abundance.",
    details: [
      "The numbers 7, 9, and 12 are considered lucky",
      "More meals = more strength for the coming year",
      "Traditional foods include sauerkraut and pork",
      "Lead melting is used to predict the future",
    ],
    symbolism: "Strength, abundance, and prosperity",
    continent: "Europe",
  },
  {
    id: "turkey",
    country: "Turkey",
    countryCode: "tr",
    emoji: "🇹🇷",
    title: "Sprinkling Salt on Doorsteps",
    description: "Turks sprinkle salt on doorsteps for peace, health, and abundance.",
    details: [
      "Salt is sprinkled right after midnight",
      "Pomegranates are smashed or hung as decorations",
      "Red is the traditional color for New Year",
      "Nazar (evil eye) amulets are gifted for protection",
    ],
    symbolism: "Protection, purification, and abundance",
    continent: "Europe",
  },
  {
    id: "argentina",
    country: "Argentina",
    countryCode: "ar",
    emoji: "🇦🇷",
    title: "Burning Puppets & Pink Underwear",
    description: "Argentinians burn puppets representing the old year and wear pink underwear for love.",
    details: [
      "Puppets (muñecos) represent negative aspects of the past year",
      "Pink underwear attracts love and romance",
      "Eating lentejas (lentils) at midnight brings prosperity",
      "Toasting with champagne and sidra (cider) is traditional",
    ],
    symbolism: "Letting go of negativity, love, and abundance",
    continent: "Americas",
  },
];

/**
 * Get traditions by continent
 */
export function getTraditionsByContinent(continent: Tradition["continent"]) {
  return TRADITIONS.filter((t) => t.continent === continent);
}

/**
 * Get random traditions
 */
export function getRandomTraditions(count: number = 3) {
  const shuffled = [...TRADITIONS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Get all continents with tradition counts
 */
export function getContinentCounts() {
  const counts: Record<string, number> = {};
  TRADITIONS.forEach((t) => {
    counts[t.continent] = (counts[t.continent] || 0) + 1;
  });
  return counts;
}
