// ========================================
// 🧪 TEST CONFIGURATION
// ========================================
// Centralized test mode configuration for all components
// Change these values to test the application with different dates

export const TEST_MODE = false;

export const TEST_TARGET_DATE = {
  year: 2025,
  month: 10, // 0-indexed: 10 = November
  day: 20,
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Get the target midnight date based on TEST_MODE
 * @param zoneTime - Current time in the timezone
 * @returns Date object representing the target midnight
 */
export function getTargetMidnight(zoneTime: Date): Date {
  const nextMidnight = new Date(zoneTime);

  if (TEST_MODE) {
    // Use test target date
    nextMidnight.setFullYear(TEST_TARGET_DATE.year);
    nextMidnight.setMonth(TEST_TARGET_DATE.month);
    nextMidnight.setDate(TEST_TARGET_DATE.day);
    nextMidnight.setHours(0, 0, 0, 0);
  } else {
    // Use actual New Year 2026
    nextMidnight.setFullYear(2026);
    nextMidnight.setMonth(0); // January (0-indexed)
    nextMidnight.setDate(1);
    nextMidnight.setHours(0, 0, 0, 0);
  }

  return nextMidnight;
}

/**
 * Get the target midnight timestamp in UTC
 * Used for timezone calculations that need UTC timestamp
 * @param offsetHours - Timezone offset in hours
 * @returns UTC timestamp of midnight for the given timezone
 */
export function getTargetMidnightUTC(offsetHours: number = 0): number {
  if (TEST_MODE) {
    // Calculate UTC timestamp for midnight in the test target date
    return Date.UTC(
      TEST_TARGET_DATE.year,
      TEST_TARGET_DATE.month,
      TEST_TARGET_DATE.day,
      0,
      0,
      0
    ) - offsetHours * 60 * 60 * 1000;
  } else {
    // Calculate UTC timestamp for midnight on Jan 1, 2026
    return Date.UTC(2026, 0, 1, 0, 0, 0) - offsetHours * 60 * 60 * 1000;
  }
}

/**
 * Format the target date for display
 * @returns Formatted string describing the target date
 */
export function getTargetDateDisplay(): string {
  if (TEST_MODE) {
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    return `${TEST_TARGET_DATE.day} ${monthNames[TEST_TARGET_DATE.month]} ${TEST_TARGET_DATE.year}`;
  }
  return "1 Jan 2026";
}
