'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { API_ENDPOINTS, QURAN_EDITIONS } from '@/config/api';
import QuranAudioPlayer from '@/components/QuranAudioPlayer';

interface Ayah {
    number: number;
    numberInSurah: number;
    text: string;
    juz: number;
    page: number;
    hizbQuarter: number;
}

interface AyahWithTranslation {
    arabic: Ayah;
    translation: Ayah;
}

interface SurahInfo {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: 'Meccan' | 'Medinan';
}

export default function SurahPage() {
    const params = useParams();
    const surahId = parseInt(params.id as string, 10);

    const [surahInfo, setSurahInfo] = useState<SurahInfo | null>(null);
    const [ayahs, setAyahs] = useState<AyahWithTranslation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedEdition, setSelectedEdition] = useState('fr.hamidullah');
    const [showTranslation, setShowTranslation] = useState(true);
    const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
    const [favorites, setFavorites] = useState<number[]>([]);
    const [mounted, setMounted] = useState(false);
    const [currentPlayingAyah, setCurrentPlayingAyah] = useState<number | null>(null);
    const [showAudioPlayer, setShowAudioPlayer] = useState(false);

    const fontSizes = useMemo(() => ({
        small: { arabic: 'text-xl', translation: 'text-sm' },
        medium: { arabic: 'text-2xl md:text-3xl', translation: 'text-base' },
        large: { arabic: 'text-3xl md:text-4xl', translation: 'text-lg' },
    }), []);

    // Prevent hydration issues
    useEffect(() => {
        setMounted(true);
    }, []);

    // Load favorites from localStorage
    useEffect(() => {
        if (mounted) {
            const saved = localStorage.getItem('nur-favorite-verses');
            if (saved) {
                try {
                    setFavorites(JSON.parse(saved));
                } catch {
                    setFavorites([]);
                }
            }
        }
    }, [mounted]);

    // Save last read position
    const saveLastRead = useCallback((ayahNumber: number) => {
        if (surahInfo && mounted) {
            localStorage.setItem('nur-last-read', JSON.stringify({
                surah: surahId,
                surahName: surahInfo.englishName,
                ayah: ayahNumber,
                date: new Date().toISOString()
            }));
        }
    }, [surahId, surahInfo, mounted]);

    // Fetch surah with translation
    useEffect(() => {
        const fetchSurah = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(
                    API_ENDPOINTS.QURAN.SURAH_WITH_TRANSLATION(surahId, selectedEdition)
                );

                if (!response.ok) {
                    throw new Error('Erreur lors du chargement de la sourate');
                }

                const data = await response.json();

                if (data.code === 200 && data.data && data.data.length >= 2) {
                    const arabicData = data.data[0];
                    const translationData = data.data[1];

                    setSurahInfo({
                        number: arabicData.number,
                        name: arabicData.name,
                        englishName: arabicData.englishName,
                        englishNameTranslation: arabicData.englishNameTranslation,
                        numberOfAyahs: arabicData.numberOfAyahs,
                        revelationType: arabicData.revelationType,
                    });

                    // Combine Arabic and translation with Bismillah cleanup
                    const combinedAyahs: AyahWithTranslation[] = arabicData.ayahs.map(
                        (arabic: Ayah, index: number) => {
                            let cleanText = arabic.text;

                            // Remove Bismillah from the first verse of surahs (except Al-Fatiha)
                            if (surahId !== 1 && arabic.numberInSurah === 1) {
                                // Regex to match Bismillah in various forms at the start of the string
                                // Matches "Bismillah..." followed by optional spaces
                                const bismillahRegex = /^[\s\u0600-\u06FF]*?(?:بِسْمِ|بسم)\s*(?:ٱللَّهِ|الله)\s*(?:ٱلرَّحْمَٰنِ|الرحمن)\s*(?:ٱلرَّحِيمِ|الرحيم)\s*/;

                                cleanText = cleanText.replace(bismillahRegex, '').trim();
                            }

                            return {
                                arabic: { ...arabic, text: cleanText },
                                translation: translationData.ayahs[index],
                            };
                        }
                    );

                    setAyahs(combinedAyahs);
                } else {
                    throw new Error('Données invalides');
                }
            } catch (err) {
                console.error('Error fetching surah:', err);
                setError('Impossible de charger la sourate. Vérifiez votre connexion internet.');
            } finally {
                setLoading(false);
            }
        };

        if (surahId >= 1 && surahId <= 114) {
            fetchSurah();
        } else {
            setError('Numéro de sourate invalide (1-114)');
            setLoading(false);
        }
    }, [surahId, selectedEdition]);

    // Toggle favorite
    const toggleFavorite = useCallback((ayahNumber: number) => {
        const globalNumber = ayahs.find(a => a.arabic.numberInSurah === ayahNumber)?.arabic.number;
        if (!globalNumber) return;

        const newFavorites = favorites.includes(globalNumber)
            ? favorites.filter((f) => f !== globalNumber)
            : [...favorites, globalNumber];

        setFavorites(newFavorites);
        localStorage.setItem('nur-favorite-verses', JSON.stringify(newFavorites));
    }, [ayahs, favorites]);

    // Copy verse
    const copyVerse = useCallback((ayah: AyahWithTranslation) => {
        const text = `${ayah.arabic.text}\n\n"${ayah.translation.text}"\n\n— ${surahInfo?.englishName} (${surahInfo?.number}:${ayah.arabic.numberInSurah})`;
        navigator.clipboard.writeText(text);
    }, [surahInfo]);

    // Share verse
    const shareVerse = useCallback(async (ayah: AyahWithTranslation) => {
        const text = `${ayah.arabic.text}\n\n"${ayah.translation.text}"\n\n— ${surahInfo?.englishName} (${surahInfo?.number}:${ayah.arabic.numberInSurah})`;

        if (navigator.share) {
            try {
                await navigator.share({ text });
            } catch { }
        } else {
            copyVerse(ayah);
        }
    }, [surahInfo, copyVerse]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin text-5xl mb-4">📖</div>
                    <p className="text-zinc-500 dark:text-zinc-400">Chargement de la sourate...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                <div className="glass-card p-8 text-center max-w-md">
                    <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
                    <Link
                        href="/quran"
                        className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                    >
                        Retour aux sourates
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Navigation */}
                <div className="flex items-center justify-between mb-6">
                    <Link href="/quran" className="text-amber-600 hover:underline flex items-center gap-2">
                        ← Sourates
                    </Link>
                    <div className="flex gap-2">
                        {surahId > 1 && (
                            <Link
                                href={`/quran/${surahId - 1}`}
                                className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                            >
                                ← Précédente
                            </Link>
                        )}
                        {surahId < 114 && (
                            <Link
                                href={`/quran/${surahId + 1}`}
                                className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                            >
                                Suivante →
                            </Link>
                        )}
                    </div>
                </div>

                {/* Surah Header */}
                {surahInfo && (
                    <header className="glass-card p-8 mb-8 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500"></div>

                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {surahInfo.number}
                        </div>

                        <h1 className="font-arabic text-4xl md:text-5xl text-zinc-900 dark:text-zinc-100 mb-2">
                            {surahInfo.name}
                        </h1>
                        <h2 className="text-2xl font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                            {surahInfo.englishName}
                        </h2>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                            {surahInfo.englishNameTranslation}
                        </p>

                        <div className="flex items-center justify-center gap-4 text-sm text-zinc-500">
                            <span className={`px-3 py-1 rounded-full ${surahInfo.revelationType === 'Meccan'
                                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                                : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                                }`}>
                                {surahInfo.revelationType === 'Meccan' ? 'Mecquoise' : 'Médinoise'}
                            </span>
                            <span>{surahInfo.numberOfAyahs} versets</span>
                        </div>
                    </header>
                )}

                {/* Controls */}
                <div className="glass-card p-4 mb-8 flex flex-wrap gap-4 items-center justify-between">
                    {/* Translation Selector */}
                    <div className="flex items-center gap-2">
                        <label className="text-sm text-zinc-500">Traduction :</label>
                        <select
                            value={selectedEdition}
                            onChange={(e) => setSelectedEdition(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm"
                        >
                            {Object.entries(QURAN_EDITIONS).map(([key, edition]) => (
                                <option key={key} value={key}>
                                    {edition.name} ({edition.language})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Font Size */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-zinc-500">Taille :</span>
                        {(['small', 'medium', 'large'] as const).map((size, i) => (
                            <button
                                key={size}
                                onClick={() => setFontSize(size)}
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${fontSize === size
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                                    }`}
                            >
                                {'A'.repeat(i + 1).charAt(0)}
                            </button>
                        ))}
                    </div>

                    {/* Show Translation Toggle */}
                    <button
                        onClick={() => setShowTranslation(!showTranslation)}
                        className={`px-4 py-1.5 rounded-lg text-sm transition-colors ${showTranslation
                            ? 'bg-emerald-500 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600'
                            }`}
                    >
                        {showTranslation ? 'Masquer traduction' : 'Afficher traduction'}
                    </button>

                    {/* Audio Toggle */}
                    <button
                        onClick={() => setShowAudioPlayer(!showAudioPlayer)}
                        className={`px-4 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-2 ${showAudioPlayer
                            ? 'bg-purple-500 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600'
                            }`}
                    >
                        🎧 Audio
                    </button>
                </div>

                {/* Audio Player */}
                {showAudioPlayer && surahInfo && (
                    <div className="mb-8">
                        <QuranAudioPlayer
                            surahNumber={surahId}
                            ayahNumber={currentPlayingAyah || 1}
                            numberOfAyahs={surahInfo.numberOfAyahs}
                            onAyahComplete={() => {
                                // Passer au verset suivant automatiquement
                                const current = currentPlayingAyah || 1;
                                if (current < surahInfo.numberOfAyahs) {
                                    setCurrentPlayingAyah(current + 1);
                                }
                            }}
                            autoPlay={currentPlayingAyah !== null}
                        />
                    </div>
                )}

                {/* Bismillah */}
                {surahId !== 1 && surahId !== 9 && (
                    <div className="text-center mb-8">
                        <p className="font-arabic text-3xl text-amber-600 dark:text-amber-400">
                            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                        {showTranslation && (
                            <p className="text-zinc-500 dark:text-zinc-400 mt-2 italic">
                                Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux
                            </p>
                        )}
                    </div>
                )}

                {/* Ayahs - Optimized without individual animations */}
                <div className="space-y-4">
                    {ayahs.map((ayah) => {
                        const isFavorite = mounted && favorites.includes(ayah.arabic.number);

                        return (
                            <div
                                key={ayah.arabic.number}
                                id={`verse-${ayah.arabic.numberInSurah}`}
                                className="glass-card p-6 relative group hover:shadow-lg transition-shadow"
                                onClick={() => saveLastRead(ayah.arabic.numberInSurah)}
                            >
                                {/* Verse Number Badge - Ornamental Style */}
                                <div className="absolute top-6 left-6 flex items-center justify-center w-12 h-12 bg-[url('/ornament.svg')] bg-contain bg-no-repeat bg-center text-zinc-600 dark:text-zinc-400 font-bold text-sm z-10">
                                    {ayah.arabic.numberInSurah}
                                </div>

                                {/* Arabic Text - Justified and Enhanced */}
                                <div className="mb-6 pl-16">
                                    <p
                                        className={`font-quran ${fontSizes[fontSize].arabic} text-right text-zinc-900 dark:text-zinc-100 leading-[2.5]`}
                                        dir="rtl"
                                    >
                                        {ayah.arabic.text}
                                        <span className="inline-flex items-center justify-center w-8 h-8 mr-2 text-xl text-amber-500 font-arabic">
                                            ۝
                                        </span>
                                    </p>
                                </div>

                                {/* Translation */}
                                {showTranslation && (
                                    <p className={`${fontSizes[fontSize].translation} text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-200 dark:border-zinc-700 pt-4`}>
                                        {ayah.translation.text}
                                    </p>
                                )}

                                {/* Actions */}
                                <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleFavorite(ayah.arabic.numberInSurah); }}
                                        className={`p-2 rounded-lg transition-colors ${isFavorite ? 'text-amber-500' : 'text-zinc-400 hover:text-amber-500'}`}
                                        title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                                    >
                                        {isFavorite ? '⭐' : '☆'}
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); copyVerse(ayah); }}
                                        className="p-2 rounded-lg text-zinc-400 hover:text-emerald-500 transition-colors"
                                        title="Copier"
                                    >
                                        📋
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentPlayingAyah(ayah.arabic.numberInSurah);
                                            setShowAudioPlayer(true);
                                        }}
                                        className={`p-2 rounded-lg transition-colors ${currentPlayingAyah === ayah.arabic.numberInSurah
                                            ? 'text-purple-500'
                                            : 'text-zinc-400 hover:text-purple-500'
                                            }`}
                                        title="Écouter"
                                    >
                                        🎧
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); shareVerse(ayah); }}
                                        className="p-2 rounded-lg text-zinc-400 hover:text-blue-500 transition-colors"
                                        title="Partager"
                                    >
                                        🔗
                                    </button>
                                    <span className="text-xs text-zinc-400 ml-auto">
                                        Juz {ayah.arabic.juz} • Page {ayah.arabic.page}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Navigation */}
                <div className="flex items-center justify-between mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-700">
                    {surahId > 1 && (
                        <Link
                            href={`/quran/${surahId - 1}`}
                            className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        >
                            ← Sourate précédente
                        </Link>
                    )}
                    <Link
                        href="/quran"
                        className="px-6 py-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all"
                    >
                        Toutes les sourates
                    </Link>
                    {surahId < 114 && (
                        <Link
                            href={`/quran/${surahId + 1}`}
                            className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        >
                            Sourate suivante →
                        </Link>
                    )}
                </div>

                {/* Source */}
                <div className="mt-8 text-center text-sm text-zinc-400">
                    <p>Source : <a href="https://alquran.cloud" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">Al-Quran Cloud API</a></p>
                </div>
            </div>
        </div>
    );
}
