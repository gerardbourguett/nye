/**
 * Estimated population data by UTC offset
 * Based on 2024 world population estimates (~8 billion people)
 * Data aggregated from major cities and countries in each timezone
 */

export const WORLD_POPULATION = 8045000000;

export const POPULATION_BY_UTC_OFFSET: Record<string, number> = {
  // UTC-12 to UTC-11
  "-12": 0, // Uninhabited
  "-11": 10000, // American Samoa, Niue

  // UTC-10 to UTC-9
  "-10": 1400000, // Hawaii, Cook Islands, French Polynesia
  "-9.5": 0, // Uninhabited
  "-9": 31000, // Most of Alaska (Anchorage area)

  // UTC-8 to UTC-7
  "-8": 55000000, // Pacific Time (LA, SF, Seattle, Vancouver, Tijuana)
  "-7": 95000000, // Mountain Time (Denver, Phoenix, Calgary, Chihuahua)

  // UTC-6 to UTC-5
  "-6": 180000000, // Central Time (Chicago, Mexico City, Central America)
  "-5": 220000000, // Eastern Time (NYC, Toronto, Lima, Bogotá, Havana)
  "-4.5": 60000, // Venezuela
  "-4": 50000000, // Atlantic Time (Caracas, La Paz, parts of Brazil, Caribbean)

  // UTC-3 to UTC-2
  "-3.5": 500000, // Newfoundland
  "-3": 250000000, // Brazil (São Paulo, Rio), Argentina, Uruguay, Greenland
  "-2": 1500000, // Parts of Brazil, South Georgia
  "-1": 250000, // Cape Verde, Azores

  // UTC+0 to UTC+1
  "0": 180000000, // UK, Ireland, Portugal, Iceland, West Africa (Ghana, Senin)
  "1": 450000000, // Central Europe (Germany, France, Spain, Italy, Poland, Nigeria, Algeria)

  // UTC+2 to UTC+3
  "2": 350000000, // Eastern Europe (Greece, Egypt, South Africa, Finland, Romania)
  "3": 280000000, // East Africa, Saudi Arabia, Iraq, Moscow, Belarus
  "3.5": 85000000, // Iran

  // UTC+4 to UTC+5
  "4": 30000000, // UAE, Georgia, Armenia
  "4.5": 85000000, // Afghanistan
  "5": 280000000, // Pakistan, Uzbekistan, Kazakhstan
  "5.5": 1450000000, // India, Sri Lanka (massive population)
  "5.75": 25000000, // Nepal

  // UTC+6 to UTC+7
  "6": 185000000, // Bangladesh, Kyrgyzstan, parts of Kazakhstan
  "6.5": 55000000, // Myanmar
  "7": 320000000, // Thailand, Vietnam, Indonesia (western), Cambodia, Laos

  // UTC+8 to UTC+9
  "8": 1850000000, // China, Singapore, Philippines, Western Australia, Malaysia, Hong Kong, Taiwan (huge!)
  "8.75": 550000, // Eucla, Australia (very small)
  "9": 180000000, // Japan, Korea, parts of Indonesia, Palau
  "9.5": 27000000, // Central Australia (Adelaide, Darwin)

  // UTC+10 to UTC+11
  "10": 32000000, // Eastern Australia (Sydney, Brisbane, Melbourne), Papua New Guinea
  "10.5": 2000, // Lord Howe Island
  "11": 1500000, // Solomon Islands, New Caledonia, Vanuatu

  // UTC+12 to UTC+14
  "12": 5500000, // New Zealand, Fiji, parts of Russia (Kamchatka)
  "12.75": 800000, // Chatham Islands
  "13": 180000, // Tonga, Samoa
  "13.75": 1500, // Chatham Islands DST
  "14": 25000, // Kiribati (Line Islands) - first to celebrate!
};

/**
 * Calculate total population in timezones that have already passed a specific hour
 */
export function getPopulationPastMidnight(currentUTC: Date, targetYear: number): number {
  const currentUTCHours = currentUTC.getUTCHours();
  const currentUTCMinutes = currentUTC.getUTCMinutes();
  const currentUTCMonth = currentUTC.getUTCMonth();
  const currentUTCDate = currentUTC.getUTCDate();

  // Check if we're in the New Year's Eve window (Dec 31 - Jan 1)
  const isNewYearsEve =
    (currentUTCMonth === 11 && currentUTCDate === 31) ||
    (currentUTCMonth === 0 && currentUTCDate === 1);

  if (!isNewYearsEve) {
    return 0; // Not New Year's time
  }

  let totalPopulation = 0;

  // Calculate which offsets have passed midnight
  Object.entries(POPULATION_BY_UTC_OFFSET).forEach(([offset, population]) => {
    const utcOffset = parseFloat(offset);

    // Calculate what hour it is in this timezone
    const localHour = (currentUTCHours + utcOffset + 24) % 24;
    const localDate = currentUTCDate;

    // More complex calculation considering date changes
    let hasPassedMidnight = false;

    if (currentUTCMonth === 11 && currentUTCDate === 31) {
      // It's Dec 31 in UTC
      // Timezones with positive offset might already be Jan 1
      if (utcOffset > 0) {
        const hoursPastUTC = utcOffset;
        if (currentUTCHours + hoursPastUTC >= 24) {
          // They're in Jan 1
          hasPassedMidnight = true;
        }
      }
    } else if (currentUTCMonth === 0 && currentUTCDate === 1) {
      // It's Jan 1 in UTC
      if (utcOffset < 0) {
        // Negative offsets might still be Dec 31
        hasPassedMidnight = false;
      } else {
        // Positive offsets are definitely in Jan 1
        hasPassedMidnight = true;
      }

      // But if it's early Jan 1 UTC, some positive offsets passed midnight hours ago
      if (utcOffset > currentUTCHours) {
        hasPassedMidnight = true;
      }
    }

    if (hasPassedMidnight) {
      totalPopulation += population;
    }
  });

  return totalPopulation;
}

/**
 * Calculate population currently celebrating (within 30 min of midnight)
 */
export function getPopulationCelebrating(currentUTC: Date): number {
  const currentUTCHours = currentUTC.getUTCHours();
  const currentUTCMinutes = currentUTC.getUTCMinutes();
  const currentUTCMonth = currentUTC.getUTCMonth();
  const currentUTCDate = currentUTC.getUTCDate();

  const isNewYearsEve =
    (currentUTCMonth === 11 && currentUTCDate === 31) ||
    (currentUTCMonth === 0 && currentUTCDate === 1);

  if (!isNewYearsEve) {
    return 0;
  }

  let celebratingPopulation = 0;

  Object.entries(POPULATION_BY_UTC_OFFSET).forEach(([offset, population]) => {
    const utcOffset = parseFloat(offset);
    const offsetMinutes = utcOffset * 60;
    const currentMinutesSinceMidnight = currentUTCHours * 60 + currentUTCMinutes;

    // Calculate minutes since midnight in this timezone
    const localMinutes = (currentMinutesSinceMidnight + offsetMinutes + 24 * 60) % (24 * 60);

    // Consider "celebrating" as 23:30 - 00:29 (30 min before and after midnight)
    const isCelebrating =
      (localMinutes >= 23 * 60 + 30) || // After 23:30
      (localMinutes <= 29); // Before 00:30

    if (isCelebrating) {
      celebratingPopulation += population;
    }
  });

  return celebratingPopulation;
}

/**
 * Get number of unique timezone offsets that have passed midnight
 */
export function getTimezonesPastMidnight(currentUTC: Date): number {
  const currentUTCHours = currentUTC.getUTCHours();
  const currentUTCMonth = currentUTC.getUTCMonth();
  const currentUTCDate = currentUTC.getUTCDate();

  const isNewYearsEve =
    (currentUTCMonth === 11 && currentUTCDate === 31) ||
    (currentUTCMonth === 0 && currentUTCDate === 1);

  if (!isNewYearsEve) {
    return 0;
  }

  let count = 0;

  Object.keys(POPULATION_BY_UTC_OFFSET).forEach((offset) => {
    const utcOffset = parseFloat(offset);

    let hasPassedMidnight = false;

    if (currentUTCMonth === 11 && currentUTCDate === 31) {
      if (utcOffset > 0 && currentUTCHours + utcOffset >= 24) {
        hasPassedMidnight = true;
      }
    } else if (currentUTCMonth === 0 && currentUTCDate === 1) {
      if (utcOffset >= 0 || utcOffset > currentUTCHours - 24) {
        hasPassedMidnight = true;
      }
    }

    if (hasPassedMidnight) {
      count++;
    }
  });

  return count;
}

/**
 * Format large numbers with commas
 */
export function formatPopulation(num: number): string {
  return num.toLocaleString('en-US');
}

/**
 * Calculate percentage of world population
 */
export function getPopulationPercentage(population: number): number {
  return (population / WORLD_POPULATION) * 100;
}
