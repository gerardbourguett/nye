/**
 * World Cities Data for 3D Globe
 * Comprehensive mapping of major cities to their timezone IDs
 * Coordinates sourced from geographic databases
 */

export interface CityData {
  name: string;
  country: string;
  lat: number;
  lng: number;
  tzid: string;
  population?: number; // Optional: for filtering major cities
}

/**
 * Major world cities mapped to IANA timezone identifiers
 * Covers all 92 timezones from the TopoJSON data
 */
export const WORLD_CITIES: CityData[] = [
  // Pacific/Kiritimati (UTC+14) - First to celebrate New Year
  { name: "Kiritimati", country: "Kiribati", lat: 1.8721, lng: -157.4278, tzid: "Pacific/Kiritimati", population: 6500 },

  // Pacific/Chatham (UTC+13:45)
  { name: "Waitangi", country: "Chatham Islands", lat: -43.9500, lng: -176.5667, tzid: "Pacific/Chatham", population: 600 },

  // Pacific/Tongatapu (UTC+13)
  { name: "Nuku'alofa", country: "Tonga", lat: -21.1393, lng: -175.2196, tzid: "Pacific/Tongatapu", population: 24500 },

  // Pacific/Auckland (UTC+13 DST)
  { name: "Auckland", country: "New Zealand", lat: -36.8485, lng: 174.7633, tzid: "Pacific/Auckland", population: 1470000 },
  { name: "Wellington", country: "New Zealand", lat: -41.2865, lng: 174.7762, tzid: "Pacific/Auckland", population: 215000 },
  { name: "Christchurch", country: "New Zealand", lat: -43.5321, lng: 172.6362, tzid: "Pacific/Auckland", population: 381500 },

  // Pacific/Fiji (UTC+12)
  { name: "Suva", country: "Fiji", lat: -18.1416, lng: 178.4419, tzid: "Pacific/Fiji", population: 93000 },

  // Australia/Sydney (UTC+11 DST)
  { name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, tzid: "Australia/Sydney", population: 5312000 },
  { name: "Melbourne", country: "Australia", lat: -37.8136, lng: 144.9631, tzid: "Australia/Sydney", population: 5078000 },
  { name: "Canberra", country: "Australia", lat: -35.2809, lng: 149.1300, tzid: "Australia/Sydney", population: 431000 },

  // Australia/Lord_Howe (UTC+10:30)
  { name: "Lord Howe Island", country: "Australia", lat: -31.5500, lng: 159.0833, tzid: "Australia/Lord_Howe", population: 350 },

  // Pacific/Norfolk (UTC+11/+12 DST)
  { name: "Kingston", country: "Norfolk Island", lat: -29.0545, lng: 167.9597, tzid: "Pacific/Norfolk", population: 880 },
  { name: "Burnt Pine", country: "Norfolk Island", lat: -29.0333, lng: 167.9500, tzid: "Pacific/Norfolk", population: 600 },

  // Australia/Brisbane (UTC+10)
  { name: "Brisbane", country: "Australia", lat: -27.4698, lng: 153.0251, tzid: "Australia/Brisbane", population: 2560000 },
  { name: "Gold Coast", country: "Australia", lat: -28.0167, lng: 153.4000, tzid: "Australia/Brisbane", population: 679000 },

  // Australia/Adelaide (UTC+10:30 DST)
  { name: "Adelaide", country: "Australia", lat: -34.9285, lng: 138.6007, tzid: "Australia/Adelaide", population: 1346000 },

  // Australia/Darwin (UTC+9:30)
  { name: "Darwin", country: "Australia", lat: -12.4634, lng: 130.8456, tzid: "Australia/Darwin", population: 148000 },

  // Australia/Eucla (UTC+8:45) - Unique timezone!
  { name: "Eucla", country: "Australia", lat: -31.6833, lng: 128.8667, tzid: "Australia/Eucla", population: 86 },
  { name: "Border Village", country: "Australia", lat: -31.7833, lng: 129.0000, tzid: "Australia/Eucla", population: 12 },

  // Asia/Tokyo (UTC+9)
  { name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, tzid: "Asia/Tokyo", population: 13960000 },
  { name: "Osaka", country: "Japan", lat: 34.6937, lng: 135.5023, tzid: "Asia/Tokyo", population: 2725000 },
  { name: "Kyoto", country: "Japan", lat: 35.0116, lng: 135.7681, tzid: "Asia/Tokyo", population: 1475000 },
  { name: "Yokohama", country: "Japan", lat: 35.4437, lng: 139.6380, tzid: "Asia/Tokyo", population: 3749000 },
  { name: "Fukuoka", country: "Japan", lat: 33.5904, lng: 130.4017, tzid: "Asia/Tokyo", population: 1594000 },
  { name: "Sapporo", country: "Japan", lat: 43.0642, lng: 141.3469, tzid: "Asia/Tokyo", population: 1973000 },

  // Asia/Seoul (Korea uses +9)
  { name: "Seoul", country: "South Korea", lat: 37.5665, lng: 126.9780, tzid: "Asia/Tokyo", population: 9776000 },
  { name: "Busan", country: "South Korea", lat: 35.1796, lng: 129.0756, tzid: "Asia/Tokyo", population: 3413000 },

  // Asia/Sakhalin (UTC+11)
  { name: "Yuzhno-Sakhalinsk", country: "Russia", lat: 46.9590, lng: 142.7386, tzid: "Asia/Sakhalin", population: 181700 },

  // Asia/Manila (UTC+8)
  { name: "Manila", country: "Philippines", lat: 14.5995, lng: 120.9842, tzid: "Asia/Manila", population: 1780000 },
  { name: "Quezon City", country: "Philippines", lat: 14.6760, lng: 121.0437, tzid: "Asia/Manila", population: 2936000 },
  { name: "Cebu City", country: "Philippines", lat: 10.3157, lng: 123.8854, tzid: "Asia/Manila", population: 923000 },

  // Asia/Jakarta (UTC+7)
  { name: "Jakarta", country: "Indonesia", lat: -6.2088, lng: 106.8456, tzid: "Asia/Jakarta", population: 10560000 },
  { name: "Bandung", country: "Indonesia", lat: -6.9175, lng: 107.6191, tzid: "Asia/Jakarta", population: 2575000 },
  { name: "Surabaya", country: "Indonesia", lat: -7.2575, lng: 112.7521, tzid: "Asia/Jakarta", population: 2874000 },

  // Asia/Bangkok (UTC+7)
  { name: "Bangkok", country: "Thailand", lat: 13.7563, lng: 100.5018, tzid: "Asia/Jakarta", population: 10539000 },
  { name: "Chiang Mai", country: "Thailand", lat: 18.7883, lng: 98.9853, tzid: "Asia/Jakarta", population: 131000 },

  // Asia/Ho_Chi_Minh (UTC+7)
  { name: "Ho Chi Minh City", country: "Vietnam", lat: 10.8231, lng: 106.6297, tzid: "Asia/Jakarta", population: 8993000 },
  { name: "Hanoi", country: "Vietnam", lat: 21.0285, lng: 105.8542, tzid: "Asia/Jakarta", population: 8053000 },

  // Asia/Singapore (UTC+8)
  { name: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, tzid: "Asia/Manila", population: 5685000 },

  // Asia/Hong_Kong (UTC+8)
  { name: "Hong Kong", country: "Hong Kong", lat: 22.3193, lng: 114.1694, tzid: "Asia/Manila", population: 7482000 },

  // Asia/Shanghai (UTC+8)
  { name: "Shanghai", country: "China", lat: 31.2304, lng: 121.4737, tzid: "Asia/Manila", population: 27058000 },
  { name: "Beijing", country: "China", lat: 39.9042, lng: 116.4074, tzid: "Asia/Manila", population: 21540000 },
  { name: "Guangzhou", country: "China", lat: 23.1291, lng: 113.2644, tzid: "Asia/Manila", population: 15300000 },
  { name: "Shenzhen", country: "China", lat: 22.5431, lng: 114.0579, tzid: "Asia/Manila", population: 12528000 },
  { name: "Chengdu", country: "China", lat: 30.5728, lng: 104.0668, tzid: "Asia/Manila", population: 16045000 },
  { name: "Chongqing", country: "China", lat: 29.4316, lng: 106.9123, tzid: "Asia/Manila", population: 32054000 },

  // Asia/Taipei (UTC+8)
  { name: "Taipei", country: "Taiwan", lat: 25.0330, lng: 121.5654, tzid: "Asia/Manila", population: 2646000 },

  // Asia/Kuala_Lumpur (UTC+8)
  { name: "Kuala Lumpur", country: "Malaysia", lat: 3.1390, lng: 101.6869, tzid: "Asia/Manila", population: 1768000 },

  // Asia/Yangon (UTC+6:30)
  { name: "Yangon", country: "Myanmar", lat: 16.8661, lng: 96.1951, tzid: "Asia/Yangon", population: 5211000 },
  { name: "Mandalay", country: "Myanmar", lat: 21.9588, lng: 96.0891, tzid: "Asia/Yangon", population: 1726000 },

  // Asia/Dhaka (UTC+6)
  { name: "Dhaka", country: "Bangladesh", lat: 23.8103, lng: 90.4125, tzid: "Asia/Dhaka", population: 21006000 },
  { name: "Chittagong", country: "Bangladesh", lat: 22.3569, lng: 91.7832, tzid: "Asia/Dhaka", population: 5020000 },

  // Asia/Kolkata (UTC+5:30)
  { name: "Mumbai", country: "India", lat: 19.0760, lng: 72.8777, tzid: "Asia/Kolkata", population: 20411000 },
  { name: "Delhi", country: "India", lat: 28.7041, lng: 77.1025, tzid: "Asia/Kolkata", population: 31870000 },
  { name: "Bangalore", country: "India", lat: 12.9716, lng: 77.5946, tzid: "Asia/Kolkata", population: 12765000 },
  { name: "Hyderabad", country: "India", lat: 17.3850, lng: 78.4867, tzid: "Asia/Kolkata", population: 10004000 },
  { name: "Chennai", country: "India", lat: 13.0827, lng: 80.2707, tzid: "Asia/Kolkata", population: 10971000 },
  { name: "Kolkata", country: "India", lat: 22.5726, lng: 88.3639, tzid: "Asia/Kolkata", population: 14850000 },
  { name: "Pune", country: "India", lat: 18.5204, lng: 73.8567, tzid: "Asia/Kolkata", population: 6430000 },

  // Asia/Kathmandu (UTC+5:45)
  { name: "Kathmandu", country: "Nepal", lat: 27.7172, lng: 85.3240, tzid: "Asia/Kathmandu", population: 1442000 },

  // Asia/Karachi (UTC+5)
  { name: "Karachi", country: "Pakistan", lat: 24.8607, lng: 67.0011, tzid: "Asia/Karachi", population: 16094000 },
  { name: "Lahore", country: "Pakistan", lat: 31.5497, lng: 74.3436, tzid: "Asia/Karachi", population: 11738000 },
  { name: "Islamabad", country: "Pakistan", lat: 33.6844, lng: 73.0479, tzid: "Asia/Karachi", population: 1095000 },

  // Asia/Kabul (UTC+4:30)
  { name: "Kabul", country: "Afghanistan", lat: 34.5553, lng: 69.2075, tzid: "Asia/Kabul", population: 4273000 },

  // Asia/Dubai (UTC+4)
  { name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, tzid: "Asia/Dubai", population: 3411000 },
  { name: "Abu Dhabi", country: "UAE", lat: 24.4539, lng: 54.3773, tzid: "Asia/Dubai", population: 1483000 },
  { name: "Sharjah", country: "UAE", lat: 25.3463, lng: 55.4209, tzid: "Asia/Dubai", population: 1405000 },

  // Asia/Tehran (UTC+3:30)
  { name: "Tehran", country: "Iran", lat: 35.6892, lng: 51.3890, tzid: "Asia/Tehran", population: 9135000 },
  { name: "Mashhad", country: "Iran", lat: 36.2974, lng: 59.6057, tzid: "Asia/Tehran", population: 3001000 },
  { name: "Isfahan", country: "Iran", lat: 32.6546, lng: 51.6680, tzid: "Asia/Tehran", population: 1961000 },

  // Europe/Moscow (UTC+3)
  { name: "Moscow", country: "Russia", lat: 55.7558, lng: 37.6173, tzid: "Europe/Moscow", population: 12506000 },
  { name: "Saint Petersburg", country: "Russia", lat: 59.9311, lng: 30.3609, tzid: "Europe/Moscow", population: 5384000 },
  { name: "Novosibirsk", country: "Russia", lat: 55.0084, lng: 82.9357, tzid: "Europe/Moscow", population: 1621000 },
  { name: "Volgograd", country: "Russia", lat: 48.7080, lng: 44.5133, tzid: "Europe/Moscow", population: 1008000 },
  { name: "Voronezh", country: "Russia", lat: 51.6720, lng: 39.1843, tzid: "Europe/Moscow", population: 1058000 },
  { name: "Rostov-on-Don", country: "Russia", lat: 47.2357, lng: 39.7015, tzid: "Europe/Moscow", population: 1137000 },
  { name: "Krasnodar", country: "Russia", lat: 45.0355, lng: 38.9753, tzid: "Europe/Moscow", population: 948000 },
  { name: "Kaliningrad", country: "Russia", lat: 54.7104, lng: 20.4522, tzid: "Europe/Kaliningrad", population: 490000 },

  // Europe/Kyiv (UTC+2)
  { name: "Kyiv", country: "Ukraine", lat: 50.4501, lng: 30.5234, tzid: "Europe/Kyiv", population: 2950000 },
  { name: "Kharkiv", country: "Ukraine", lat: 49.9935, lng: 36.2304, tzid: "Europe/Kyiv", population: 1433000 },
  { name: "Odesa", country: "Ukraine", lat: 46.4825, lng: 30.7233, tzid: "Europe/Kyiv", population: 1017000 },
  { name: "Dnipro", country: "Ukraine", lat: 48.4647, lng: 35.0462, tzid: "Europe/Kyiv", population: 980000 },
  { name: "Lviv", country: "Ukraine", lat: 49.8397, lng: 24.0297, tzid: "Europe/Kyiv", population: 721000 },

  // Europe/Minsk (UTC+3)
  { name: "Minsk", country: "Belarus", lat: 53.9006, lng: 27.5590, tzid: "Europe/Minsk", population: 2009000 },
  { name: "Gomel", country: "Belarus", lat: 52.4345, lng: 30.9754, tzid: "Europe/Minsk", population: 481000 },

  // Europe/Vilnius (UTC+2)
  { name: "Vilnius", country: "Lithuania", lat: 54.6872, lng: 25.2797, tzid: "Europe/Vilnius", population: 580000 },

  // Europe/Riga (UTC+2)
  { name: "Riga", country: "Latvia", lat: 56.9496, lng: 24.1052, tzid: "Europe/Riga", population: 633000 },

  // Europe/Tallinn (UTC+2)
  { name: "Tallinn", country: "Estonia", lat: 59.4370, lng: 24.7536, tzid: "Europe/Tallinn", population: 438000 },

  // Europe/Tbilisi (UTC+4)
  { name: "Tbilisi", country: "Georgia", lat: 41.7151, lng: 44.8271, tzid: "Asia/Tbilisi", population: 1118000 },
  { name: "Batumi", country: "Georgia", lat: 41.6168, lng: 41.6367, tzid: "Asia/Tbilisi", population: 154000 },

  // Asia/Yerevan (UTC+4)
  { name: "Yerevan", country: "Armenia", lat: 40.1792, lng: 44.4991, tzid: "Asia/Yerevan", population: 1093000 },

  // Asia/Baku (UTC+4)
  { name: "Baku", country: "Azerbaijan", lat: 40.4093, lng: 49.8671, tzid: "Asia/Baku", population: 2277000 },

  // Asia/Yekaterinburg (UTC+5)
  { name: "Yekaterinburg", country: "Russia", lat: 56.8389, lng: 60.6057, tzid: "Asia/Yekaterinburg", population: 1493000 },
  { name: "Chelyabinsk", country: "Russia", lat: 55.1644, lng: 61.4368, tzid: "Asia/Yekaterinburg", population: 1196000 },
  { name: "Ufa", country: "Russia", lat: 54.7388, lng: 55.9721, tzid: "Asia/Yekaterinburg", population: 1128000 },
  { name: "Perm", country: "Russia", lat: 58.0105, lng: 56.2502, tzid: "Asia/Yekaterinburg", population: 1055000 },

  // Asia/Omsk (UTC+6)
  { name: "Omsk", country: "Russia", lat: 54.9885, lng: 73.3242, tzid: "Asia/Omsk", population: 1154000 },

  // Asia/Almaty (UTC+6)
  { name: "Almaty", country: "Kazakhstan", lat: 43.2220, lng: 76.8512, tzid: "Asia/Almaty", population: 2000000 },
  { name: "Shymkent", country: "Kazakhstan", lat: 42.3000, lng: 69.6000, tzid: "Asia/Almaty", population: 1011000 },

  // Asia/Qostanay (UTC+6)
  { name: "Nur-Sultan", country: "Kazakhstan", lat: 51.1694, lng: 71.4491, tzid: "Asia/Qostanay", population: 1136000 },

  // Asia/Tashkent (UTC+5)
  { name: "Tashkent", country: "Uzbekistan", lat: 41.2995, lng: 69.2401, tzid: "Asia/Tashkent", population: 2516000 },
  { name: "Samarkand", country: "Uzbekistan", lat: 39.6270, lng: 66.9750, tzid: "Asia/Tashkent", population: 546000 },
  { name: "Bukhara", country: "Uzbekistan", lat: 39.7747, lng: 64.4286, tzid: "Asia/Tashkent", population: 280000 },

  // Asia/Ashgabat (UTC+5)
  { name: "Ashgabat", country: "Turkmenistan", lat: 37.9601, lng: 58.3261, tzid: "Asia/Ashgabat", population: 1032000 },

  // Asia/Dushanbe (UTC+5)
  { name: "Dushanbe", country: "Tajikistan", lat: 38.5598, lng: 68.7738, tzid: "Asia/Dushanbe", population: 846000 },

  // Asia/Bishkek (UTC+6)
  { name: "Bishkek", country: "Kyrgyzstan", lat: 42.8746, lng: 74.5698, tzid: "Asia/Bishkek", population: 1027000 },

  // Asia/Krasnoyarsk (UTC+7)
  { name: "Krasnoyarsk", country: "Russia", lat: 56.0153, lng: 92.8932, tzid: "Asia/Krasnoyarsk", population: 1095000 },

  // Asia/Irkutsk (UTC+8)
  { name: "Irkutsk", country: "Russia", lat: 52.2870, lng: 104.2805, tzid: "Asia/Irkutsk", population: 623000 },

  // Asia/Yakutsk (UTC+9)
  { name: "Yakutsk", country: "Russia", lat: 62.0355, lng: 129.6755, tzid: "Asia/Yakutsk", population: 311000 },

  // Asia/Vladivostok (UTC+10)
  { name: "Vladivostok", country: "Russia", lat: 43.1056, lng: 131.8735, tzid: "Asia/Vladivostok", population: 604000 },
  { name: "Khabarovsk", country: "Russia", lat: 48.4827, lng: 135.0838, tzid: "Asia/Vladivostok", population: 617000 },

  // Asia/Magadan (UTC+11)
  { name: "Magadan", country: "Russia", lat: 59.5638, lng: 150.8027, tzid: "Asia/Magadan", population: 92000 },

  // Asia/Kamchatka (UTC+12)
  { name: "Petropavlovsk-Kamchatsky", country: "Russia", lat: 53.0245, lng: 158.6433, tzid: "Asia/Kamchatka", population: 179000 },

  // Asia/Anadyr (UTC+12)
  { name: "Anadyr", country: "Russia", lat: 64.7336, lng: 177.4965, tzid: "Asia/Anadyr", population: 15000 },

  // Asia/Jerusalem (UTC+2)
  { name: "Jerusalem", country: "Israel", lat: 31.7683, lng: 35.2137, tzid: "Asia/Jerusalem", population: 936000 },
  { name: "Tel Aviv", country: "Israel", lat: 32.0853, lng: 34.7818, tzid: "Asia/Jerusalem", population: 460000 },

  // Asia/Beirut (UTC+2)
  { name: "Beirut", country: "Lebanon", lat: 33.8886, lng: 35.4955, tzid: "Asia/Beirut", population: 2385000 },

  // Asia/Gaza (UTC+2)
  { name: "Gaza", country: "Palestine", lat: 31.5017, lng: 34.4668, tzid: "Asia/Gaza", population: 711000 },

  // Africa/Cairo (UTC+2)
  { name: "Cairo", country: "Egypt", lat: 30.0444, lng: 31.2357, tzid: "Africa/Cairo", population: 20901000 },
  { name: "Alexandria", country: "Egypt", lat: 31.2001, lng: 29.9187, tzid: "Africa/Cairo", population: 5200000 },
  { name: "Giza", country: "Egypt", lat: 30.0131, lng: 31.2089, tzid: "Africa/Cairo", population: 4367000 },
  { name: "Khartoum", country: "Sudan", lat: 15.5007, lng: 32.5599, tzid: "Africa/Cairo", population: 5534000 },
  { name: "Tripoli", country: "Libya", lat: 32.8872, lng: 13.1913, tzid: "Africa/Cairo", population: 1165000 },

  // East Africa (UTC+3)
  { name: "Nairobi", country: "Kenya", lat: -1.2864, lng: 36.8172, tzid: "Africa/Cairo", population: 4922000 },
  { name: "Addis Ababa", country: "Ethiopia", lat: 9.0320, lng: 38.7469, tzid: "Africa/Cairo", population: 5005000 },
  { name: "Dar es Salaam", country: "Tanzania", lat: -6.7924, lng: 39.2083, tzid: "Africa/Cairo", population: 6702000 },
  { name: "Kampala", country: "Uganda", lat: 0.3476, lng: 32.5825, tzid: "Africa/Cairo", population: 3652000 },
  { name: "Mogadishu", country: "Somalia", lat: 2.0469, lng: 45.3182, tzid: "Africa/Cairo", population: 2610000 },
  { name: "Antananarivo", country: "Madagascar", lat: -18.8792, lng: 47.5079, tzid: "Africa/Cairo", population: 3369000 },
  { name: "Mombasa", country: "Kenya", lat: -4.0435, lng: 39.6682, tzid: "Africa/Cairo", population: 1208000 },
  { name: "Dodoma", country: "Tanzania", lat: -6.1630, lng: 35.7516, tzid: "Africa/Cairo", population: 410000 },
  { name: "Kigali", country: "Rwanda", lat: -1.9536, lng: 30.0606, tzid: "Africa/Cairo", population: 1132000 },
  { name: "Bujumbura", country: "Burundi", lat: -3.3761, lng: 29.3600, tzid: "Africa/Cairo", population: 1013000 },
  { name: "Asmara", country: "Eritrea", lat: 15.3229, lng: 38.9251, tzid: "Africa/Cairo", population: 963000 },
  { name: "Djibouti City", country: "Djibouti", lat: 11.8251, lng: 42.5903, tzid: "Africa/Cairo", population: 604000 },
  { name: "Juba", country: "South Sudan", lat: 4.8594, lng: 31.5713, tzid: "Africa/Cairo", population: 525000 },
  { name: "Toamasina", country: "Madagascar", lat: -18.1443, lng: 49.4021, tzid: "Africa/Cairo", population: 325000 },

  // Africa/Johannesburg (UTC+2)
  { name: "Johannesburg", country: "South Africa", lat: -26.2041, lng: 28.0473, tzid: "Africa/Johannesburg", population: 5783000 },
  { name: "Cape Town", country: "South Africa", lat: -33.9249, lng: 18.4241, tzid: "Africa/Johannesburg", population: 4618000 },
  { name: "Durban", country: "South Africa", lat: -29.8587, lng: 31.0218, tzid: "Africa/Johannesburg", population: 3721000 },
  { name: "Pretoria", country: "South Africa", lat: -25.7479, lng: 28.2293, tzid: "Africa/Johannesburg", population: 2566000 },
  { name: "Port Elizabeth", country: "South Africa", lat: -33.9608, lng: 25.6022, tzid: "Africa/Johannesburg", population: 1263000 },
  { name: "Harare", country: "Zimbabwe", lat: -17.8252, lng: 31.0335, tzid: "Africa/Johannesburg", population: 1515000 },
  { name: "Lusaka", country: "Zambia", lat: -15.3875, lng: 28.3228, tzid: "Africa/Johannesburg", population: 2774000 },
  { name: "Maputo", country: "Mozambique", lat: -25.9692, lng: 32.5732, tzid: "Africa/Johannesburg", population: 1101000 },
  { name: "Gaborone", country: "Botswana", lat: -24.6282, lng: 25.9231, tzid: "Africa/Johannesburg", population: 246000 },
  { name: "Windhoek", country: "Namibia", lat: -22.5597, lng: 17.0832, tzid: "Africa/Johannesburg", population: 431000 },
  { name: "Mbabane", country: "Eswatini", lat: -26.3054, lng: 31.1367, tzid: "Africa/Johannesburg", population: 94900 },
  { name: "Maseru", country: "Lesotho", lat: -29.3167, lng: 27.4833, tzid: "Africa/Johannesburg", population: 330000 },
  { name: "Bloemfontein", country: "South Africa", lat: -29.0852, lng: 26.1596, tzid: "Africa/Johannesburg", population: 520000 },
  { name: "Bulawayo", country: "Zimbabwe", lat: -20.1500, lng: 28.5833, tzid: "Africa/Johannesburg", population: 665000 },
  { name: "Kitwe", country: "Zambia", lat: -12.8024, lng: 28.2132, tzid: "Africa/Johannesburg", population: 522000 },
  { name: "Beira", country: "Mozambique", lat: -19.8436, lng: 34.8389, tzid: "Africa/Johannesburg", population: 533000 },
  { name: "Lilongwe", country: "Malawi", lat: -13.9626, lng: 33.7741, tzid: "Africa/Johannesburg", population: 1122000 },
  { name: "Blantyre", country: "Malawi", lat: -15.7861, lng: 35.0058, tzid: "Africa/Johannesburg", population: 800000 },

  // Europe/Athens (UTC+2)
  { name: "Athens", country: "Greece", lat: 37.9838, lng: 23.7275, tzid: "Europe/Athens", population: 3154000 },

  // Europe/Chisinau (UTC+2)
  { name: "Chisinau", country: "Moldova", lat: 47.0105, lng: 28.8638, tzid: "Europe/Chisinau", population: 686000 },

  // Europe/Paris (UTC+1)
  { name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, tzid: "Europe/Paris", population: 11020000 },
  { name: "Lyon", country: "France", lat: 45.7640, lng: 4.8357, tzid: "Europe/Paris", population: 2323000 },
  { name: "Marseille", country: "France", lat: 43.2965, lng: 5.3698, tzid: "Europe/Paris", population: 1873000 },

  // Europe/Berlin (UTC+1)
  { name: "Berlin", country: "Germany", lat: 52.5200, lng: 13.4050, tzid: "Europe/Paris", population: 3769000 },
  { name: "Munich", country: "Germany", lat: 48.1351, lng: 11.5820, tzid: "Europe/Paris", population: 1558000 },
  { name: "Frankfurt", country: "Germany", lat: 50.1109, lng: 8.6821, tzid: "Europe/Paris", population: 753000 },
  { name: "Hamburg", country: "Germany", lat: 53.5511, lng: 9.9937, tzid: "Europe/Paris", population: 1899000 },

  // Europe/Rome (UTC+1)
  { name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964, tzid: "Europe/Paris", population: 4342000 },
  { name: "Milan", country: "Italy", lat: 45.4642, lng: 9.1900, tzid: "Europe/Paris", population: 3140000 },
  { name: "Naples", country: "Italy", lat: 40.8518, lng: 14.2681, tzid: "Europe/Paris", population: 2186000 },

  // Europe/Madrid (UTC+1)
  { name: "Madrid", country: "Spain", lat: 40.4168, lng: -3.7038, tzid: "Europe/Paris", population: 6642000 },
  { name: "Barcelona", country: "Spain", lat: 41.3851, lng: 2.1734, tzid: "Europe/Paris", population: 5575000 },
  { name: "Valencia", country: "Spain", lat: 39.4699, lng: -0.3763, tzid: "Europe/Paris", population: 1628000 },
  { name: "Seville", country: "Spain", lat: 37.3891, lng: -5.9845, tzid: "Europe/Paris", population: 1305000 },

  // Europe/Amsterdam (UTC+1)
  { name: "Amsterdam", country: "Netherlands", lat: 52.3676, lng: 4.9041, tzid: "Europe/Paris", population: 1149000 },
  { name: "Rotterdam", country: "Netherlands", lat: 51.9244, lng: 4.4777, tzid: "Europe/Paris", population: 651000 },

  // Europe/Brussels (UTC+1)
  { name: "Brussels", country: "Belgium", lat: 50.8503, lng: 4.3517, tzid: "Europe/Paris", population: 2081000 },

  // Europe/Vienna (UTC+1)
  { name: "Vienna", country: "Austria", lat: 48.2082, lng: 16.3738, tzid: "Europe/Paris", population: 1911000 },

  // Europe/Warsaw (UTC+1)
  { name: "Warsaw", country: "Poland", lat: 52.2297, lng: 21.0122, tzid: "Europe/Paris", population: 1790000 },
  { name: "Krakow", country: "Poland", lat: 50.0647, lng: 19.9450, tzid: "Europe/Paris", population: 780000 },

  // Europe/Stockholm (UTC+1)
  { name: "Stockholm", country: "Sweden", lat: 59.3293, lng: 18.0686, tzid: "Europe/Paris", population: 975000 },

  // Europe/Copenhagen (UTC+1)
  { name: "Copenhagen", country: "Denmark", lat: 55.6761, lng: 12.5683, tzid: "Europe/Paris", population: 1346000 },

  // Europe/Oslo (UTC+1)
  { name: "Oslo", country: "Norway", lat: 59.9139, lng: 10.7522, tzid: "Europe/Paris", population: 1041000 },

  // Europe/Helsinki (UTC+2)
  { name: "Helsinki", country: "Finland", lat: 60.1695, lng: 24.9354, tzid: "Europe/Athens", population: 1502000 },

  // Europe/Prague (UTC+1)
  { name: "Prague", country: "Czech Republic", lat: 50.0755, lng: 14.4378, tzid: "Europe/Paris", population: 1309000 },

  // Europe/Budapest (UTC+1)
  { name: "Budapest", country: "Hungary", lat: 47.4979, lng: 19.0402, tzid: "Europe/Paris", population: 1752000 },

  // Europe/Bucharest (UTC+2)
  { name: "Bucharest", country: "Romania", lat: 44.4268, lng: 26.1025, tzid: "Europe/Athens", population: 1883000 },

  // Europe/London (UTC+0)
  { name: "London", country: "United Kingdom", lat: 51.5074, lng: -0.1278, tzid: "Europe/London", population: 9648000 },
  { name: "Manchester", country: "United Kingdom", lat: 53.4808, lng: -2.2426, tzid: "Europe/London", population: 2770000 },
  { name: "Birmingham", country: "United Kingdom", lat: 52.4862, lng: -1.8904, tzid: "Europe/London", population: 2897000 },
  { name: "Edinburgh", country: "United Kingdom", lat: 55.9533, lng: -3.1883, tzid: "Europe/London", population: 524000 },

  // Europe/Dublin (UTC+0)
  { name: "Dublin", country: "Ireland", lat: 53.3498, lng: -6.2603, tzid: "Europe/Dublin", population: 1228000 },

  // Europe/Lisbon (UTC+0)
  { name: "Lisbon", country: "Portugal", lat: 38.7223, lng: -9.1393, tzid: "Europe/Lisbon", population: 2870000 },
  { name: "Porto", country: "Portugal", lat: 41.1579, lng: -8.6291, tzid: "Europe/Lisbon", population: 1312000 },

  // Antarctica/Troll (UTC+0/+2 DST) - Norwegian research station
  { name: "Troll Station", country: "Antarctica (Norway)", lat: -72.0114, lng: 2.5350, tzid: "Antarctica/Troll", population: 40 },

  // Africa/Lagos (UTC+1)
  { name: "Lagos", country: "Nigeria", lat: 6.5244, lng: 3.3792, tzid: "Africa/Lagos", population: 15388000 },
  { name: "Kano", country: "Nigeria", lat: 12.0022, lng: 8.5919, tzid: "Africa/Lagos", population: 3999000 },
  { name: "Ibadan", country: "Nigeria", lat: 7.3775, lng: 3.9470, tzid: "Africa/Lagos", population: 3649000 },
  { name: "Abuja", country: "Nigeria", lat: 9.0765, lng: 7.3986, tzid: "Africa/Lagos", population: 3278000 },
  { name: "Port Harcourt", country: "Nigeria", lat: 4.8156, lng: 7.0498, tzid: "Africa/Lagos", population: 3171000 },
  { name: "Kinshasa", country: "DR Congo", lat: -4.4419, lng: 15.2663, tzid: "Africa/Lagos", population: 14970000 },
  { name: "Luanda", country: "Angola", lat: -8.8368, lng: 13.2343, tzid: "Africa/Lagos", population: 8330000 },
  { name: "Douala", country: "Cameroon", lat: 4.0511, lng: 9.7679, tzid: "Africa/Lagos", population: 3663000 },
  { name: "Yaoundé", country: "Cameroon", lat: 3.8480, lng: 11.5021, tzid: "Africa/Lagos", population: 3656000 },
  { name: "Brazzaville", country: "Republic of Congo", lat: -4.2634, lng: 15.2429, tzid: "Africa/Lagos", population: 2388000 },
  { name: "Libreville", country: "Gabon", lat: 0.4162, lng: 9.4673, tzid: "Africa/Lagos", population: 797000 },
  { name: "Niamey", country: "Niger", lat: 13.5127, lng: 2.1128, tzid: "Africa/Lagos", population: 1302000 },
  { name: "N'Djamena", country: "Chad", lat: 12.1348, lng: 15.0557, tzid: "Africa/Lagos", population: 1323000 },
  { name: "Malabo", country: "Equatorial Guinea", lat: 3.7500, lng: 8.7833, tzid: "Africa/Lagos", population: 297000 },
  { name: "Bangui", country: "Central African Republic", lat: 4.3947, lng: 18.5582, tzid: "Africa/Lagos", population: 889000 },
  { name: "Algiers", country: "Algeria", lat: 36.7538, lng: 3.0588, tzid: "Africa/Lagos", population: 3416000 },
  { name: "Tunis", country: "Tunisia", lat: 36.8065, lng: 10.1815, tzid: "Africa/Lagos", population: 2365000 },
  { name: "Benin City", country: "Nigeria", lat: 6.3350, lng: 5.6037, tzid: "Africa/Lagos", population: 1782000 },
  { name: "Lubumbashi", country: "DR Congo", lat: -11.6709, lng: 27.4794, tzid: "Africa/Lagos", population: 2584000 },
  { name: "Mbuji-Mayi", country: "DR Congo", lat: -6.1500, lng: 23.6000, tzid: "Africa/Lagos", population: 2525000 },
  { name: "Oran", country: "Algeria", lat: 35.6969, lng: -0.6331, tzid: "Africa/Lagos", population: 852000 },
  { name: "Constantine", country: "Algeria", lat: 36.3650, lng: 6.6147, tzid: "Africa/Lagos", population: 450000 },

  // Africa/Abidjan (UTC+0)
  { name: "Abidjan", country: "Ivory Coast", lat: 5.3600, lng: -4.0083, tzid: "Africa/Abidjan", population: 5203000 },
  { name: "Accra", country: "Ghana", lat: 5.6037, lng: -0.1870, tzid: "Africa/Abidjan", population: 2439000 },
  { name: "Dakar", country: "Senegal", lat: 14.6937, lng: -17.4441, tzid: "Africa/Abidjan", population: 3140000 },
  { name: "Bamako", country: "Mali", lat: 12.6392, lng: -8.0029, tzid: "Africa/Abidjan", population: 2713000 },
  { name: "Conakry", country: "Guinea", lat: 9.6412, lng: -13.5784, tzid: "Africa/Abidjan", population: 2055000 },
  { name: "Ouagadougou", country: "Burkina Faso", lat: 12.3714, lng: -1.5197, tzid: "Africa/Abidjan", population: 2780000 },
  { name: "Monrovia", country: "Liberia", lat: 6.3156, lng: -10.8074, tzid: "Africa/Abidjan", population: 1469000 },
  { name: "Freetown", country: "Sierra Leone", lat: 8.4657, lng: -13.2317, tzid: "Africa/Abidjan", population: 1202000 },
  { name: "Lomé", country: "Togo", lat: 6.1256, lng: 1.2318, tzid: "Africa/Abidjan", population: 1870000 },
  { name: "Cotonou", country: "Benin", lat: 6.3703, lng: 2.3912, tzid: "Africa/Abidjan", population: 679000 },
  { name: "Kumasi", country: "Ghana", lat: 6.6885, lng: -1.6244, tzid: "Africa/Abidjan", population: 3348000 },
  { name: "Nouakchott", country: "Mauritania", lat: 18.0735, lng: -15.9582, tzid: "Africa/Abidjan", population: 1259000 },
  { name: "Bissau", country: "Guinea-Bissau", lat: 11.8592, lng: -15.5956, tzid: "Africa/Abidjan", population: 492000 },
  { name: "Banjul", country: "Gambia", lat: 13.4549, lng: -16.5790, tzid: "Africa/Abidjan", population: 437000 },

  // Africa/Casablanca (UTC+1 DST)
  { name: "Casablanca", country: "Morocco", lat: 33.5731, lng: -7.5898, tzid: "Africa/Casablanca", population: 3752000 },
  { name: "Rabat", country: "Morocco", lat: 34.0209, lng: -6.8416, tzid: "Africa/Casablanca", population: 577000 },
  { name: "Marrakech", country: "Morocco", lat: 31.6295, lng: -7.9811, tzid: "Africa/Casablanca", population: 928850 },
  { name: "Fes", country: "Morocco", lat: 34.0181, lng: -5.0078, tzid: "Africa/Casablanca", population: 1112000 },
  { name: "Tangier", country: "Morocco", lat: 35.7595, lng: -5.8340, tzid: "Africa/Casablanca", population: 947952 },

  // Atlantic/Azores (UTC-1)
  { name: "Ponta Delgada", country: "Portugal (Azores)", lat: 37.7412, lng: -25.6756, tzid: "Atlantic/Azores", population: 68800 },

  // Atlantic/Cape_Verde (UTC-1)
  { name: "Praia", country: "Cape Verde", lat: 14.9331, lng: -23.5133, tzid: "Atlantic/Cape_Verde", population: 159000 },

  // America/Noronha (UTC-2)
  { name: "Fernando de Noronha", country: "Brazil", lat: -3.8500, lng: -32.4167, tzid: "America/Noronha", population: 3000 },

  // America/Sao_Paulo (UTC-3)
  { name: "São Paulo", country: "Brazil", lat: -23.5505, lng: -46.6333, tzid: "America/Sao_Paulo", population: 22043000 },
  { name: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lng: -43.1729, tzid: "America/Sao_Paulo", population: 13634000 },
  { name: "Brasília", country: "Brazil", lat: -15.8267, lng: -47.9218, tzid: "America/Sao_Paulo", population: 3055000 },
  { name: "Salvador", country: "Brazil", lat: -12.9714, lng: -38.5014, tzid: "America/Sao_Paulo", population: 3899000 },
  { name: "Belo Horizonte", country: "Brazil", lat: -19.9167, lng: -43.9345, tzid: "America/Sao_Paulo", population: 6000000 },
  { name: "Fortaleza", country: "Brazil", lat: -3.7319, lng: -38.5267, tzid: "America/Sao_Paulo", population: 4000000 },
  { name: "Recife", country: "Brazil", lat: -8.0476, lng: -34.8770, tzid: "America/Sao_Paulo", population: 4140000 },
  { name: "Curitiba", country: "Brazil", lat: -25.4284, lng: -49.2733, tzid: "America/Sao_Paulo", population: 3574000 },
  { name: "Porto Alegre", country: "Brazil", lat: -30.0346, lng: -51.2177, tzid: "America/Sao_Paulo", population: 4140000 },
  { name: "Manaus", country: "Brazil", lat: -3.1190, lng: -60.0217, tzid: "America/Manaus", population: 2220000 },
  { name: "Belém", country: "Brazil", lat: -1.4558, lng: -48.5039, tzid: "America/Sao_Paulo", population: 2491000 },

  // America/Campo_Grande (UTC-4)
  { name: "Campo Grande", country: "Brazil", lat: -20.4697, lng: -54.6201, tzid: "America/Campo_Grande", population: 906000 },

  // America/Cuiaba (UTC-4)
  { name: "Cuiabá", country: "Brazil", lat: -15.6014, lng: -56.0979, tzid: "America/Cuiaba", population: 618000 },

  // America/Boa_Vista (UTC-4)
  { name: "Boa Vista", country: "Brazil", lat: 2.8235, lng: -60.6758, tzid: "America/Boa_Vista", population: 420000 },

  // America/Porto_Velho (UTC-4)
  { name: "Porto Velho", country: "Brazil", lat: -8.7612, lng: -63.9004, tzid: "America/Porto_Velho", population: 539000 },

  // America/Rio_Branco (UTC-5)
  { name: "Rio Branco", country: "Brazil", lat: -9.9747, lng: -67.8244, tzid: "America/Rio_Branco", population: 413000 },

  // America/Asuncion (UTC-4/-3 DST)
  { name: "Asunción", country: "Paraguay", lat: -25.2637, lng: -57.5759, tzid: "America/Asuncion", population: 3279000 },
  { name: "Ciudad del Este", country: "Paraguay", lat: -25.5095, lng: -54.6112, tzid: "America/Asuncion", population: 301000 },

  // America/La_Paz (UTC-4)
  { name: "La Paz", country: "Bolivia", lat: -16.5000, lng: -68.1500, tzid: "America/La_Paz", population: 2003000 },
  { name: "Santa Cruz", country: "Bolivia", lat: -17.8146, lng: -63.1561, tzid: "America/La_Paz", population: 1454000 },
  { name: "Cochabamba", country: "Bolivia", lat: -17.3895, lng: -66.1568, tzid: "America/La_Paz", population: 630000 },
  { name: "Sucre", country: "Bolivia", lat: -19.0196, lng: -65.2619, tzid: "America/La_Paz", population: 299000 },

  // America/Santiago (UTC-3)
  { name: "Santiago", country: "Chile", lat: -33.4489, lng: -70.6693, tzid: "America/Santiago", population: 6811000 },
  { name: "Valparaíso", country: "Chile", lat: -33.0458, lng: -71.6197, tzid: "America/Santiago", population: 295000 },

  // America/Buenos_Aires (UTC-3)
  { name: "Buenos Aires", country: "Argentina", lat: -34.6037, lng: -58.3816, tzid: "America/Santiago", population: 15154000 },
  { name: "Córdoba", country: "Argentina", lat: -31.4201, lng: -64.1888, tzid: "America/Santiago", population: 1528000 },
  { name: "Rosario", country: "Argentina", lat: -32.9468, lng: -60.6393, tzid: "America/Santiago", population: 1307000 },

  // America/Montevideo (UTC-3)
  { name: "Montevideo", country: "Uruguay", lat: -34.9011, lng: -56.1645, tzid: "America/Santiago", population: 1752000 },

  // America/St_Johns (UTC-3:30)
  { name: "St. John's", country: "Canada", lat: 47.5615, lng: -52.7126, tzid: "America/St_Johns", population: 108860 },

  // America/Miquelon (UTC-3/-2 DST) - French territory
  { name: "Saint-Pierre", country: "France (St. Pierre & Miquelon)", lat: 46.7811, lng: -56.1764, tzid: "America/Miquelon", population: 5394 },

  // America/Nuuk (UTC-2/-1 DST) - Greenland
  { name: "Nuuk", country: "Greenland (Denmark)", lat: 64.1814, lng: -51.6941, tzid: "America/Nuuk", population: 19604 },
  { name: "Sisimiut", country: "Greenland (Denmark)", lat: 66.9395, lng: -53.6673, tzid: "America/Nuuk", population: 5582 },
  { name: "Ilulissat", country: "Greenland (Denmark)", lat: 69.2196, lng: -51.0986, tzid: "America/Nuuk", population: 4670 },

  // America/Halifax (UTC-4)
  { name: "Halifax", country: "Canada", lat: 44.6488, lng: -63.5752, tzid: "America/Halifax", population: 431000 },

  // America/Caracas (UTC-4)
  { name: "Caracas", country: "Venezuela", lat: 10.4806, lng: -66.9036, tzid: "America/Caracas", population: 2935000 },

  // America/Lima (UTC-5)
  { name: "Lima", country: "Peru", lat: -12.0464, lng: -77.0428, tzid: "America/Lima", population: 10719000 },
  { name: "Arequipa", country: "Peru", lat: -16.4090, lng: -71.5375, tzid: "America/Lima", population: 1080000 },
  { name: "Cusco", country: "Peru", lat: -13.5319, lng: -71.9675, tzid: "America/Lima", population: 428000 },

  // America/Bogota (UTC-5)
  { name: "Bogotá", country: "Colombia", lat: 4.7110, lng: -74.0721, tzid: "America/Lima", population: 10574000 },
  { name: "Medellín", country: "Colombia", lat: 6.2442, lng: -75.5812, tzid: "America/Lima", population: 2508000 },
  { name: "Cali", country: "Colombia", lat: 3.4516, lng: -76.5320, tzid: "America/Lima", population: 2227000 },
  { name: "Barranquilla", country: "Colombia", lat: 10.3910, lng: -75.4794, tzid: "America/Lima", population: 1386000 },
  { name: "Cartagena", country: "Colombia", lat: 10.3910, lng: -75.4794, tzid: "America/Lima", population: 1028000 },

  // America/Guayaquil (UTC-5)
  { name: "Quito", country: "Ecuador", lat: -0.1807, lng: -78.4678, tzid: "America/Guayaquil", population: 2781000 },
  { name: "Guayaquil", country: "Ecuador", lat: -2.1894, lng: -79.8883, tzid: "America/Guayaquil", population: 2723000 },
  { name: "Cuenca", country: "Ecuador", lat: -2.9001, lng: -79.0059, tzid: "America/Guayaquil", population: 636000 },

  // Pacific/Galapagos (UTC-6)
  { name: "Puerto Ayora", country: "Ecuador (Galápagos)", lat: -0.7436, lng: -90.3127, tzid: "Pacific/Galapagos", population: 12000 },
  { name: "Puerto Baquerizo Moreno", country: "Ecuador (Galápagos)", lat: -0.9019, lng: -89.6106, tzid: "Pacific/Galapagos", population: 8000 },

  // America/New_York (UTC-5)
  { name: "New York", country: "USA", lat: 40.7128, lng: -74.0060, tzid: "America/New_York", population: 18867000 },
  { name: "Philadelphia", country: "USA", lat: 39.9526, lng: -75.1652, tzid: "America/New_York", population: 6245000 },
  { name: "Boston", country: "USA", lat: 42.3601, lng: -71.0589, tzid: "America/New_York", population: 4873000 },
  { name: "Miami", country: "USA", lat: 25.7617, lng: -80.1918, tzid: "America/New_York", population: 6166000 },
  { name: "Atlanta", country: "USA", lat: 33.7490, lng: -84.3880, tzid: "America/New_York", population: 6089000 },
  { name: "Washington DC", country: "USA", lat: 38.9072, lng: -77.0369, tzid: "America/New_York", population: 6385000 },

  // America/Toronto (UTC-5)
  { name: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832, tzid: "America/New_York", population: 6313000 },
  { name: "Ottawa", country: "Canada", lat: 45.4215, lng: -75.6972, tzid: "America/New_York", population: 1017000 },
  { name: "Montreal", country: "Canada", lat: 45.5017, lng: -73.5673, tzid: "America/New_York", population: 4220000 },

  // America/Havana (UTC-5)
  { name: "Havana", country: "Cuba", lat: 23.1136, lng: -82.3666, tzid: "America/Havana", population: 2137000 },

  // America/Mexico_City (UTC-6)
  { name: "Mexico City", country: "Mexico", lat: 19.4326, lng: -99.1332, tzid: "America/Mexico_City", population: 21919000 },
  { name: "Guadalajara", country: "Mexico", lat: 20.6597, lng: -103.3496, tzid: "America/Mexico_City", population: 5268000 },
  { name: "Monterrey", country: "Mexico", lat: 25.6866, lng: -100.3161, tzid: "America/Mexico_City", population: 5141000 },
  { name: "Puebla", country: "Mexico", lat: 19.0414, lng: -98.2063, tzid: "America/Mexico_City", population: 3250000 },
  { name: "Tijuana", country: "Mexico", lat: 32.5149, lng: -117.0382, tzid: "America/Tijuana", population: 1922000 },
  { name: "León", country: "Mexico", lat: 21.1167, lng: -101.6833, tzid: "America/Mexico_City", population: 1579000 },

  // America/Belize (UTC-6)
  { name: "Belize City", country: "Belize", lat: 17.4979, lng: -88.1883, tzid: "America/Belize", population: 61000 },
  { name: "Belmopan", country: "Belize", lat: 17.2510, lng: -88.7590, tzid: "America/Belize", population: 20000 },

  // America/Guatemala (UTC-6)
  { name: "Guatemala City", country: "Guatemala", lat: 14.6349, lng: -90.5069, tzid: "America/Guatemala", population: 2935000 },
  { name: "Quetzaltenango", country: "Guatemala", lat: 14.8356, lng: -91.5178, tzid: "America/Guatemala", population: 180000 },

  // America/Tegucigalpa (UTC-6)
  { name: "Tegucigalpa", country: "Honduras", lat: 14.0723, lng: -87.1921, tzid: "America/Tegucigalpa", population: 1363000 },
  { name: "San Pedro Sula", country: "Honduras", lat: 15.5047, lng: -88.0250, tzid: "America/Tegucigalpa", population: 719000 },

  // America/El_Salvador (UTC-6)
  { name: "San Salvador", country: "El Salvador", lat: 13.6929, lng: -89.2182, tzid: "America/El_Salvador", population: 1870000 },

  // America/Managua (UTC-6)
  { name: "Managua", country: "Nicaragua", lat: 12.1364, lng: -86.2514, tzid: "America/Managua", population: 1055000 },
  { name: "León", country: "Nicaragua", lat: 12.4343, lng: -86.8779, tzid: "America/Managua", population: 201000 },

  // America/Costa_Rica (UTC-6)
  { name: "San José", country: "Costa Rica", lat: 9.9281, lng: -84.0907, tzid: "America/Costa_Rica", population: 1401000 },

  // America/Panama (UTC-5)
  { name: "Panama City", country: "Panama", lat: 8.9824, lng: -79.5199, tzid: "America/Panama", population: 1938000 },
  { name: "Colón", country: "Panama", lat: 9.3592, lng: -79.9009, tzid: "America/Panama", population: 78000 },

  // America/Chicago (UTC-6)
  { name: "Chicago", country: "USA", lat: 41.8781, lng: -87.6298, tzid: "America/Chicago", population: 9509000 },
  { name: "Houston", country: "USA", lat: 29.7604, lng: -95.3698, tzid: "America/Chicago", population: 7123000 },
  { name: "Dallas", country: "USA", lat: 32.7767, lng: -96.7970, tzid: "America/Chicago", population: 7637000 },
  { name: "San Antonio", country: "USA", lat: 29.4241, lng: -98.4936, tzid: "America/Chicago", population: 2558000 },

  // America/Denver (UTC-7)
  { name: "Denver", country: "USA", lat: 39.7392, lng: -104.9903, tzid: "America/Denver", population: 2963000 },
  { name: "Salt Lake City", country: "USA", lat: 40.7608, lng: -111.8910, tzid: "America/Denver", population: 1257000 },

  // America/Phoenix (UTC-7 no DST)
  { name: "Phoenix", country: "USA", lat: 33.4484, lng: -112.0740, tzid: "America/Phoenix", population: 4948000 },

  // America/Los_Angeles (UTC-8)
  { name: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, tzid: "America/Los_Angeles", population: 13200000 },
  { name: "San Francisco", country: "USA", lat: 37.7749, lng: -122.4194, tzid: "America/Los_Angeles", population: 4749000 },
  { name: "San Diego", country: "USA", lat: 32.7157, lng: -117.1611, tzid: "America/Los_Angeles", population: 3299000 },
  { name: "Seattle", country: "USA", lat: 47.6062, lng: -122.3321, tzid: "America/Los_Angeles", population: 4012000 },
  { name: "Portland", country: "USA", lat: 45.5152, lng: -122.6784, tzid: "America/Los_Angeles", population: 2511000 },
  { name: "Las Vegas", country: "USA", lat: 36.1699, lng: -115.1398, tzid: "America/Los_Angeles", population: 2228000 },

  // America/Vancouver (UTC-8)
  { name: "Vancouver", country: "Canada", lat: 49.2827, lng: -123.1207, tzid: "America/Los_Angeles", population: 2632000 },

  // America/Anchorage (UTC-9)
  { name: "Anchorage", country: "USA", lat: 61.2181, lng: -149.9003, tzid: "America/Anchorage", population: 291000 },

  // Pacific/Honolulu (UTC-10)
  { name: "Honolulu", country: "USA", lat: 21.3099, lng: -157.8581, tzid: "Pacific/Honolulu", population: 347000 },

  // America/Adak (UTC-10)
  { name: "Adak", country: "USA", lat: 51.8800, lng: -176.6581, tzid: "America/Adak", population: 171 },

  // Pacific/Gambier (UTC-9) - French Polynesia
  { name: "Rikitea", country: "French Polynesia (Gambier)", lat: -23.1203, lng: -134.9692, tzid: "Pacific/Gambier", population: 1337 },

  // Pacific/Marquesas (UTC-9:30) - French Polynesia
  { name: "Taiohae", country: "French Polynesia (Marquesas)", lat: -8.9167, lng: -140.1000, tzid: "Pacific/Marquesas", population: 2190 },
  { name: "Atuona", country: "French Polynesia (Marquesas)", lat: -9.8000, lng: -139.0333, tzid: "Pacific/Marquesas", population: 2000 },

  // Pacific/Pitcairn (UTC-8)
  { name: "Adamstown", country: "Pitcairn Islands", lat: -25.0667, lng: -130.1000, tzid: "Pacific/Pitcairn", population: 50 },

  // Pacific/Easter (UTC-6/-5 DST) - Easter Island, Chile
  { name: "Hanga Roa", country: "Chile (Easter Island)", lat: -27.1500, lng: -109.4333, tzid: "Pacific/Easter", population: 7750 },

  // Pacific/Pago_Pago (UTC-11)
  { name: "Pago Pago", country: "American Samoa", lat: -14.2756, lng: -170.7025, tzid: "Pacific/Pago_Pago", population: 3656 },
];

/**
 * Get cities filtered by minimum population
 */
export function getCitiesByPopulation(minPopulation: number): CityData[] {
  return WORLD_CITIES.filter(city =>
    !city.population || city.population >= minPopulation
  );
}

/**
 * Get cities by timezone ID
 */
export function getCitiesByTimezone(tzid: string): CityData[] {
  return WORLD_CITIES.filter(city => city.tzid === tzid);
}

/**
 * Get all unique timezone IDs
 */
export function getUniqueTimezones(): string[] {
  return Array.from(new Set(WORLD_CITIES.map(city => city.tzid)));
}
