// API Service pour récupérer les hadiths depuis Sunnah.com
// Documentation: https://sunnah.com/developers

const SUNNAH_API_URL = 'https://api.sunnah.com/v1';

// Note: Sunnah.com nécessite une clé API
// Pour le dev, on utilise leur API publique limitée
const API_KEY = process.env.NEXT_PUBLIC_SUNNAH_API_KEY || '';

export interface SunnahHadith {
    hadithNumber: string;
    arabicNumber: string;
    englishNarrator: string;
    hadithEnglish: string;
    hadithArabic: string;
    gradeEn: string;
    gradeAr: string;
    book: string;
    bookNumber: string;
    chapterId: string;
    chapterEnglish: string;
    chapterArabic: string;
    collection: string;
}

export interface SunnahCollection {
    name: string;
    shortIntro: string;
    hasbooks: boolean;
    hasChapters: boolean;
    collection: Array<{
        lang: string;
        title: string;
        shortIntro: string;
    }>;
    totalHadith: number;
    totalAvailableHadith: number;
}

// Collections disponibles sur Sunnah.com
export const SUNNAH_COLLECTIONS = [
    { id: 'bukhari', name: 'Sahih al-Bukhari', arabic: 'صحيح البخاري' },
    { id: 'muslim', name: 'Sahih Muslim', arabic: 'صحيح مسلم' },
    { id: 'nasai', name: "Sunan an-Nasa'i", arabic: 'سنن النسائي' },
    { id: 'abudawud', name: 'Sunan Abi Dawud', arabic: 'سنن أبي داود' },
    { id: 'tirmidhi', name: "Jami' at-Tirmidhi", arabic: 'جامع الترمذي' },
    { id: 'ibnmajah', name: 'Sunan Ibn Majah', arabic: 'سنن ابن ماجه' },
    { id: 'malik', name: 'Muwatta Malik', arabic: 'موطأ مالك' },
    { id: 'riyadussalihin', name: 'Riyad as-Salihin', arabic: 'رياض الصالحين' },
    { id: 'nawawi40', name: "40 Hadith Nawawi", arabic: 'الأربعون النووية' },
    { id: 'qudsi40', name: "40 Hadith Qudsi", arabic: 'الأحاديث القدسية' },
];

// Récupérer les hadiths depuis l'API avec fallback aux données locales
export async function fetchHadithsFromSunnah(
    collection: string,
    limit: number = 50
): Promise<SunnahHadith[] | null> {
    try {
        // Sunnah.com nécessite une clé API pour accéder aux données
        // Pour le moment, on utilise nos données locales
        if (!API_KEY) {
            console.warn('Sunnah.com API key not configured, using local data');
            return null;
        }

        const response = await fetch(
            `${SUNNAH_API_URL}/collections/${collection}/hadiths?limit=${limit}&page=1`,
            {
                headers: {
                    'X-API-Key': API_KEY,
                    'Accept': 'application/json',
                },
            }
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Error fetching from Sunnah.com:', error);
        return null;
    }
}

// Récupérer un hadith aléatoire
export async function getRandomHadith(collection: string = 'bukhari'): Promise<SunnahHadith | null> {
    try {
        if (!API_KEY) return null;

        const response = await fetch(
            `${SUNNAH_API_URL}/collections/${collection}/hadiths/random`,
            {
                headers: {
                    'X-API-Key': API_KEY,
                    'Accept': 'application/json',
                },
            }
        );

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching random hadith:', error);
        return null;
    }
}

// Rechercher dans les hadiths
export async function searchHadithsSunnah(
    query: string,
    collection?: string
): Promise<SunnahHadith[]> {
    try {
        if (!API_KEY) return [];

        const url = collection
            ? `${SUNNAH_API_URL}/collections/${collection}/hadiths/search?q=${encodeURIComponent(query)}`
            : `${SUNNAH_API_URL}/hadiths/search?q=${encodeURIComponent(query)}`;

        const response = await fetch(url, {
            headers: {
                'X-API-Key': API_KEY,
                'Accept': 'application/json',
            },
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Error searching hadiths:', error);
        return [];
    }
}
