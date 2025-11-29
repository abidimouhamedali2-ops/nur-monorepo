'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface QuranSurah {
  id: number;
  name: string;
  englishName: string;
  revelationType: string;
  verses: number;
}

export default function QuranPage() {
  const [surahs, setSurahs] = useState<QuranSurah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = await fetch('http://localhost:3000/quran/surahs');
        console.log('Raw response from /quran/surahs:', res.status, res.statusText);
        
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const data = await res.json();
        console.log('Parsed response data:', data);
        
        if (data.surahs && Array.isArray(data.surahs)) {
          const mappedSurahs: QuranSurah[] = data.surahs.map((surah: any) => ({
            id: surah.id,
            name: surah.name_ar || surah.english_name,
            englishName: surah.english_name,
            revelationType: surah.revelation_place === 'mecca' ? 'Meccan' : 'Medinan',
            verses: surah.verses_count
          }));
          setSurahs(mappedSurahs);
        } else {
          throw new Error('Invalid response structure');
        }
      } catch (err) {
        console.error('Failed to load surahs:', err);
        setError('Impossible de charger les sourates. Utilisation des données de secours.');
        
        // Fallback data
        const mockSurahs: QuranSurah[] = [
          { id: 1, name: 'الفاتحة', englishName: 'Al-Fatiha', revelationType: 'Meccan', verses: 7 },
          { id: 2, name: 'البقرة', englishName: 'Al-Baqarah', revelationType: 'Medinan', verses: 286 },
          { id: 3, name: 'آل عمران', englishName: 'Aal-E-Imran', revelationType: 'Medinan', verses: 200 },
          { id: 4, name: 'النساء', englishName: 'An-Nisa', revelationType: 'Medinan', verses: 176 },
          { id: 5, name: 'المائدة', englishName: 'Al-Ma\'idah', revelationType: 'Medinan', verses: 120 },
        ];
        setSurahs(mockSurahs);
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Accueil
          </Link>
          <h1 className="text-4xl font-bold mb-2">Qur'an</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Lisez le Saint Coran avec traduction et explications
          </p>
        </header>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-zinc-500">Chargement des sourates...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center mb-8">
            <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Surahs List */}
        {!loading && !error && (
          <div className="grid gap-4">
            {surahs.map((surah) => (
              <Link
                key={surah.id}
                href={`/quran/${surah.id}`}
                className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-100 dark:border-zinc-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
                      <span className="text-amber-600 dark:text-amber-400 font-bold">{surah.id}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        {surah.name}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        {surah.englishName} • {surah.verses} versets
                      </p>
                      <span className="inline-block px-2 py-1 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full mt-1">
                        {surah.revelationType}
                      </span>
                    </div>
                  </div>
                  <div className="text-amber-600 dark:text-amber-400">
                    <span className="text-2xl">📖</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Footer Info */}
        {!loading && !error && (
          <div className="mt-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
            <p>114 sourates du Saint Coran</p>
            <p className="mt-1">Cliquez sur une sourate pour commencer la lecture</p>
          </div>
        )}
      </div>
    </div>
  );
}
