// API Endpoints Configuration
// Using reliable open-source Islamic APIs

// Aladhan API for Prayer Times (Free, no API key required)
export const ALADHAN_API = 'https://api.aladhan.com/v1';

// Al-Quran Cloud API for Quran (Free, open-source)
export const QURAN_API = 'https://api.alquran.cloud/v1';

// Alternative Quran API (quran.com)
export const QURAN_COM_API = 'https://api.quran.com/api/v4';

// Local backend (fallback)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Prayer Times - Aladhan API
  PRAYER: {
    BY_COORDINATES: (lat: number, lon: number, method: number = 2) =>
      `${ALADHAN_API}/timings?latitude=${lat}&longitude=${lon}&method=${method}`,
    BY_CITY: (city: string, country: string, method: number = 2) =>
      `${ALADHAN_API}/timingsByCity?city=${city}&country=${country}&method=${method}`,
    BY_ADDRESS: (address: string, method: number = 2) =>
      `${ALADHAN_API}/timingsByAddress?address=${address}&method=${method}`,
    CALENDAR: (lat: number, lon: number, month: number, year: number, method: number = 2) =>
      `${ALADHAN_API}/calendar?latitude=${lat}&longitude=${lon}&method=${method}&month=${month}&year=${year}`,
    QIBLA: (lat: number, lon: number) => `${ALADHAN_API}/qibla/${lat}/${lon}`,
    SPECIAL_DAYS: (year: number) => `${ALADHAN_API}/gregorianDate/${year}/specialDays`,
  },

  // Quran - Al-Quran Cloud API
  QURAN: {
    ALL_SURAHS: `${QURAN_API}/surah`,
    SURAH: (id: number) => `${QURAN_API}/surah/${id}`,
    SURAH_WITH_TRANSLATION: (id: number, edition: string = 'fr.hamidullah') =>
      `${QURAN_API}/surah/${id}/editions/quran-uthmani,${edition}`,
    AYAH: (surah: number, ayah: number) => `${QURAN_API}/ayah/${surah}:${ayah}`,
    AYAH_WITH_TRANSLATION: (surah: number, ayah: number, edition: string = 'fr.hamidullah') =>
      `${QURAN_API}/ayah/${surah}:${ayah}/editions/quran-uthmani,${edition}`,
    SEARCH: (query: string, surah?: number) =>
      surah ? `${QURAN_API}/search/${query}/all/${surah}` : `${QURAN_API}/search/${query}/all/all`,
    EDITIONS: `${QURAN_API}/edition`,
    JUZ: (juz: number) => `${QURAN_API}/juz/${juz}`,
    PAGE: (page: number) => `${QURAN_API}/page/${page}`,
  },

  // Hadith - Local backend or external
  HADITH: {
    ALL: `${API_BASE_URL}/hadiths`,
    COLLECTIONS: `${API_BASE_URL}/hadiths/collections`,
    BOOKS: (collection: string) => `${API_BASE_URL}/hadiths/books?collection=${collection}`,
    BY_ID: (id: string) => `${API_BASE_URL}/hadiths/${id}`,
  },

  // Adhkar - Local backend
  ADHKAR: {
    ALL: `${API_BASE_URL}/adhkar`,
    CATEGORIES: `${API_BASE_URL}/adhkar/categories`,
    MORNING: `${API_BASE_URL}/adhkar/morning`,
    EVENING: `${API_BASE_URL}/adhkar/evening`,
    PRAYER: `${API_BASE_URL}/adhkar/prayer`,
    BY_ID: (id: string) => `${API_BASE_URL}/adhkar/${id}`,
  },
} as const;

// Prayer calculation methods
export const PRAYER_METHODS = {
  0: { name: 'Shia Ithna-Ashari', description: 'Shia Ithna-Ashari, Leva Institute, Qum' },
  1: { name: 'University of Islamic Sciences, Karachi', description: 'University of Islamic Sciences, Karachi' },
  2: { name: 'Islamic Society of North America (ISNA)', description: 'Islamic Society of North America' },
  3: { name: 'Muslim World League', description: 'Muslim World League' },
  4: { name: 'Umm Al-Qura University, Makkah', description: 'Umm Al-Qura University, Makkah' },
  5: { name: 'Egyptian General Authority of Survey', description: 'Egyptian General Authority of Survey' },
  7: { name: 'Institute of Geophysics, University of Tehran', description: 'Institute of Geophysics, University of Tehran' },
  8: { name: 'Gulf Region', description: 'Gulf Region' },
  9: { name: 'Kuwait', description: 'Kuwait' },
  10: { name: 'Qatar', description: 'Qatar' },
  11: { name: 'Majlis Ugama Islam Singapura, Singapore', description: 'Majlis Ugama Islam Singapura, Singapore' },
  12: { name: 'Union Organization Islamic de France', description: 'Union Organization Islamic de France' },
  13: { name: 'Diyanet İşleri Başkanlığı, Turkey', description: 'Diyanet İşleri Başkanlığı, Turkey' },
  14: { name: 'Spiritual Administration of Muslims of Russia', description: 'Spiritual Administration of Muslims of Russia' },
  15: { name: 'Moonsighting Committee Worldwide', description: 'Moonsighting Committee Worldwide' },
} as const;

// Quran translation editions
export const QURAN_EDITIONS = {
  'fr.hamidullah': { language: 'French', name: 'Muhammad Hamidullah' },
  'en.sahih': { language: 'English', name: 'Saheeh International' },
  'en.pickthall': { language: 'English', name: 'Pickthall' },
  'ar.muyassar': { language: 'Arabic', name: 'Tafsir Muyassar' },
  'tr.diyanet': { language: 'Turkish', name: 'Diyanet İşleri' },
  'id.indonesian': { language: 'Indonesian', name: 'Indonesian Ministry' },
  'ur.jalandhry': { language: 'Urdu', name: 'Jalandhry' },
} as const;
