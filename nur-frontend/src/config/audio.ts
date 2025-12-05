// Configuration API pour les récitations audio du Coran
// Source principale : EveryAyah.com (API gratuite et fiable)

export interface Reciter {
    id: string;
    name: string;
    arabicName: string;
    style: string;
    bitrate: string;
}

// Récitateurs disponibles via EveryAyah.com
export const RECITERS: Reciter[] = [
    {
        id: 'Abdul_Basit_Murattal_192kbps',
        name: 'Abdul Basit (Murattal)',
        arabicName: 'عبد الباسط عبد الصمد',
        style: 'Murattal (Lent et clair)',
        bitrate: '192kbps'
    },
    {
        id: 'Abdurrahmaan_As-Sudais_192kbps',
        name: 'Abdurrahman As-Sudais',
        arabicName: 'عبدالرحمن السديس',
        style: 'Imam de La Mecque',
        bitrate: '192kbps'
    },
    {
        id: 'Ghamadi_40kbps',
        name: 'Saad Al-Ghamadi',
        arabicName: 'سعد الغامدي',
        style: 'Voix claire',
        bitrate: '40kbps'
    },
    {
        id: 'Husary_128kbps',
        name: 'Mahmoud Khalil Al-Hussary',
        arabicName: 'محمود خليل الحصري',
        style: 'Muallim (Enseignement)',
        bitrate: '128kbps'
    },
    {
        id: 'Minshawi_Murattal_128kbps',
        name: 'Mohamed Siddiq Al-Minshawi',
        arabicName: 'محمد صديق المنشاوي',
        style: 'Murattal classique',
        bitrate: '128kbps'
    },
    {
        id: 'Menshawi_16kbps',
        name: 'Mohamed Siddiq Al-Minshawi (Mujawwad)',
        arabicName: 'محمد صديق المنشاوي',
        style: 'Mujawwad (Tajweed complet)',
        bitrate: '16kbps'
    },
    {
        id: 'Muhsin_Al_Qasim_192kbps',
        name: 'Muhsin Al-Qasim',
        arabicName: 'محسن القاسم',
        style: 'Imam de Médine',
        bitrate: '192kbps'
    },
    {
        id: 'Alafasy_128kbps',
        name: 'Mishary Rashid Alafasy',
        arabicName: 'مشاري بن راشد العفاسي',
        style: 'Voix moderne',
        bitrate: '128kbps'
    },
];

// Base URL pour EveryAyah.com
const EVERYAYAH_BASE_URL = 'https://everyayah.com/data';

/**
 * Génère l'URL audio pour un verset spécifique
 * @param reciterId - ID du récitateur
 * @param surahNumber - Numéro de la sourate (1-114)
 * @param ayahNumber - Numéro du verset dans la sourate
 * @returns URL de l'audio
 */
export function getAyahAudioUrl(reciterId: string, surahNumber: number, ayahNumber: number): string {
    // Format: SSSAAA où SSS = sourate (3 chiffres), AAA = verset (3 chiffres)
    const formattedSurah = String(surahNumber).padStart(3, '0');
    const formattedAyah = String(ayahNumber).padStart(3, '0');
    const filename = `${formattedSurah}${formattedAyah}.mp3`;

    return `${EVERYAYAH_BASE_URL}/${reciterId}/${filename}`;
}

/**
 * Génère les URLs audio pour une sourate complète
 * @param reciterId - ID du récitateur
 * @param surahNumber - Numéro de la sourate (1-114)
 * @param numberOfAyahs - Nombre de versets dans la sourate
 * @returns Array d'URLs audio
 */
export function getSurahAudioUrls(reciterId: string, surahNumber: number, numberOfAyahs: number): string[] {
    const urls: string[] = [];
    for (let i = 1; i <= numberOfAyahs; i++) {
        urls.push(getAyahAudioUrl(reciterId, surahNumber, i));
    }
    return urls;
}

/**
 * Obtient le récitateur par défaut
 */
export function getDefaultReciter(): Reciter {
    return RECITERS[0]; // Abdul Basit par défaut
}

/**
 * Trouve un récitateur par son ID
 */
export function getReciterById(id: string): Reciter | undefined {
    return RECITERS.find(r => r.id === id);
}

// API alternative : Quranicaudio.com pour les sourates complètes
export const QURANICAUDIO_BASE_URL = 'https://download.quranicaudio.com/quran';

/**
 * Génère l'URL pour une sourate complète via Quranicaudio.com
 * @param reciterPath - Chemin du récitateur (ex: 'abdulbaset_mujawwad')
 * @param surahNumber - Numéro de la sourate
 */
export function getQuranicaudioSurahUrl(reciterPath: string, surahNumber: number): string {
    const formattedSurah = String(surahNumber).padStart(3, '0');
    return `${QURANICAUDIO_BASE_URL}/${reciterPath}/${formattedSurah}.mp3`;
}

// Mappings des récitateurs pour Quranicaudio
export const QURANICAUDIO_RECITERS = {
    'Abdul_Basit': 'abdulbaset_mujawwad',
    'Sudais': 's_sudais',
    'Ghamadi': 'sa3d_al-ghaamidi',
    'Alafasy': 'mishaari_raashid_al_3afaasee',
} as const;
