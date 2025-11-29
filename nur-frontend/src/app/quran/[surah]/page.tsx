'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { API_ENDPOINTS } from '@/config/api';

interface QuranVerse {
  surah: number;
  ayah: number;
  text_ar: string;
  text_simple: string;
  page: number;
  juz: number;
  hizb: number;
  rub: number;
  sajdah: any;
  verse_key: string;
  verse_index: string;
}

interface QuranTranslation {
  surah: number;
  ayah: number;
  language: string;
  text: string;
  resource_name: string;
  verse_key: string;
}

interface QuranSurah {
  id: number;
  name_ar: string;
  name_simple: string;
  name_complex: string;
  english_name: string;
  verses_count: number;
  revelation_order: number;
  revelation_place: string;
  bismillah_pre: boolean;
  pages: number[];
}

interface SurahResponse {
  surah: QuranSurah;
  verses: QuranVerse[];
  translations: QuranTranslation[];
}

export default function SurahPage() {
  const params = useParams();
  const id = params.surah as string;
  const [surah, setSurah] = useState<QuranSurah | null>(null);
  const [verses, setVerses] = useState<QuranVerse[]>([]);
  const [translations, setTranslations] = useState<QuranTranslation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchSurah = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const apiUrl = `http://localhost:3000/quran/surah/${id}`;
        console.log('Fetching surah from:', apiUrl);
        
        const res = await fetch(apiUrl);
        console.log('Raw response:', res.status, res.statusText);
        
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const data: SurahResponse = await res.json();
        console.log('Parsed response data:', data);
        
        if (data.surah && data.verses && Array.isArray(data.verses)) {
          setSurah(data.surah);
          setVerses(data.verses);
          setTranslations(data.translations || []);
          
          if (data.verses.length === 0) {
            setError('Aucun verset trouvé pour cette sourate.');
          }
        } else {
          throw new Error('Structure de réponse invalide');
        }
      } catch (err) {
        console.error('Failed to load surah:', err);
        setError(`Impossible de charger cette sourate. ${retryCount < 2 ? 'Nouvelle tentative...' : 'Veuillez réessayer plus tard.'}`);
        
        // Auto retry logic
        if (retryCount < 2) {
          setTimeout(() => {
            setRetryCount(prev => prev + 1);
          }, 2000 * (retryCount + 1)); // Exponential backoff
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSurah();
    }
  }, [id, retryCount]);

  const handleVerseClick = (verseNumber: number) => {
    // Save last read verse to localStorage
    if (surah) {
      localStorage.setItem('nur-last-read', JSON.stringify({
        surah: surah.id,
        verse: verseNumber,
        surahName: surah.name_ar,
      }));
    }
  };

  const getTranslationForVerse = (ayah: number, language: string = 'fr') => {
    return translations.find(t => t.ayah === ayah && t.language === language);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-zinc-500">Chargement de la sourate...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50 flex items-center justify-center">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center max-w-md">
          <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>
          <div className="space-x-4">
            <button
              onClick={() => setRetryCount(prev => prev + 1)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Réessayer
            </button>
            <Link
              href="/quran"
              className="inline-block px-4 py-2 bg-zinc-600 text-white rounded-lg hover:bg-zinc-700 transition-colors"
            >
              Retour aux sourates
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!surah) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-zinc-500">Sourate introuvable</div>
          <Link
            href="/quran"
            className="inline-block mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Retour aux sourates
          </Link>
        </div>
      </div>
    );
  }

  if (verses.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-zinc-500 mb-4">Le contenu n'a pas pu être chargé, veuillez réessayer.</div>
          <div className="space-x-4">
            <button
              onClick={() => setRetryCount(prev => prev + 1)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Réessayer
            </button>
            <Link
              href="/quran"
              className="inline-block px-4 py-2 bg-zinc-600 text-white rounded-lg hover:bg-zinc-700 transition-colors"
            >
              Retour aux sourates
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          <Link href="/quran" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Qur’an
          </Link>
          <h1 className="text-4xl font-bold mb-2">
            {surah.id}. {surah.name_ar} ({surah.english_name})
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {verses.length} versets • {surah.revelation_place === 'mecca' ? 'Mecquoise' : 'Médinoise'}
          </p>
        </header>

        {/* Bismillah for surahs that need it */}
        {surah.bismillah_pre && (
          <div className="text-center mb-8">
            <div className="text-3xl font-arabic text-zinc-900 dark:text-zinc-100">
              ﷽
            </div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
              Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux
            </div>
          </div>
        )}

        {/* Verses */}
        <div className="space-y-6">
          {verses.map((verse, index) => {
            const translation = getTranslationForVerse(verse.ayah, 'fr');
            return (
              <div
                key={verse.verse_key}
                id={`verse-${verse.ayah}`}
                onClick={() => handleVerseClick(verse.ayah)}
                className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-amber-100 dark:border-zinc-700 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-emerald-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {verse.ayah}
                    </div>
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                      Verset {verse.ayah}
                    </div>
                  </div>
                  <div className="text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                </div>
                <p className="text-right text-2xl leading-loose font-arabic mb-4 text-zinc-900 dark:text-zinc-100">
                  {verse.text_ar}
                </p>
                {translation && (
                  <p className="text-left text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 mb-4 italic">
                    {translation.text}
                  </p>
                )}
                <div className="flex items-center space-x-4 text-sm text-zinc-500 dark:text-zinc-400">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(`${verse.text_ar}\n\n${translation?.text || ''}`);
                    }}
                    className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    Copier
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (navigator.share) {
                        navigator.share({
                          title: `Sourate ${surah.name_ar}, Verset ${verse.ayah}`,
                          text: `${verse.text_ar}\n\n${translation?.text || ''}`,
                        });
                      }
                    }}
                    className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    Partager
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            {verses.length} versets • Sourate {surah.id} • Juz {verses[0]?.juz || 1}
          </div>
          <Link
            href="/quran"
            className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Retour aux sourates
          </Link>
        </div>
      </div>
    </div>
  );
}
