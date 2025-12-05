'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_ENDPOINTS } from '@/config/api';

interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
}

export default function QuranPage() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'meccan' | 'medinan'>('all');

  // French names for surahs (top 20 most known)
  const frenchNames: Record<number, string> = {
    1: 'L\'Ouverture',
    2: 'La Vache',
    3: 'La Famille d\'Imran',
    4: 'Les Femmes',
    5: 'La Table Servie',
    6: 'Les Bestiaux',
    7: 'Al-A\'raf',
    8: 'Le Butin',
    9: 'Le Repentir',
    10: 'Jonas',
    11: 'Hud',
    12: 'Joseph',
    13: 'Le Tonnerre',
    14: 'Abraham',
    15: 'Al-Hijr',
    16: 'Les Abeilles',
    17: 'Le Voyage Nocturne',
    18: 'La Caverne',
    19: 'Marie',
    20: 'Ta-Ha',
    36: 'Ya-Sin',
    55: 'Le Tout Miséricordieux',
    56: 'L\'Événement',
    67: 'La Royauté',
    78: 'La Nouvelle',
    112: 'Le Monothéisme Pur',
    113: 'L\'Aube Naissante',
    114: 'Les Hommes',
  };

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_ENDPOINTS.QURAN.ALL_SURAHS);

        if (!response.ok) {
          throw new Error('Erreur lors du chargement des sourates');
        }

        const data = await response.json();

        if (data.code === 200 && data.data) {
          setSurahs(data.data);
          setFilteredSurahs(data.data);
        } else {
          throw new Error('Données invalides');
        }
      } catch (err) {
        console.error('Error fetching surahs:', err);
        setError('Impossible de charger les sourates. Vérifiez votre connexion internet.');
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  // Filter surahs based on search and filter
  useEffect(() => {
    let result = surahs;

    // Apply revelation type filter
    if (filter !== 'all') {
      result = result.filter(
        (s) => s.revelationType.toLowerCase() === filter
      );
    }

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.englishName.toLowerCase().includes(query) ||
          s.englishNameTranslation.toLowerCase().includes(query) ||
          s.number.toString() === query ||
          frenchNames[s.number]?.toLowerCase().includes(query)
      );
    }

    setFilteredSurahs(result);
  }, [searchQuery, filter, surahs]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="mb-8 animate-fade-in">
          <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Accueil
          </Link>
          <div className="text-center">
            <div className="font-arabic text-4xl text-amber-600 dark:text-amber-400 mb-2">
              ﷽
            </div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
              القرآن الكريم
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Le Saint Coran - 114 Sourates
            </p>
          </div>
        </header>

        {/* Search & Filter */}
        <div className="glass-card p-4 mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Rechercher une sourate..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400">
                🔍
              </span>
            </div>

            {/* Filter */}
            <div className="flex gap-2">
              {[
                { value: 'all', label: 'Toutes' },
                { value: 'meccan', label: 'Mecquoises' },
                { value: 'medinan', label: 'Médinoises' },
              ].map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value as typeof filter)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all ${filter === f.value
                      ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {filteredSurahs.length}
            </div>
            <div className="text-xs text-zinc-500">Sourates affichées</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {surahs.filter((s) => s.revelationType === 'Meccan').length}
            </div>
            <div className="text-xs text-zinc-500">Mecquoises</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {surahs.filter((s) => s.revelationType === 'Medinan').length}
            </div>
            <div className="text-xs text-zinc-500">Médinoises</div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-4xl mb-4">📖</div>
            <p className="text-zinc-500 dark:text-zinc-400">Chargement des sourates...</p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="glass-card p-6 text-center mb-8 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
            <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Surahs Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
            {filteredSurahs.map((surah) => (
              <Link
                key={surah.number}
                href={`/quran/${surah.number}`}
                className="glass-card p-5 card-hover group relative overflow-hidden"
              >
                {/* Number Badge */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {surah.number}
                </div>

                {/* Revelation Type Indicator */}
                <div className={`absolute top-0 left-0 w-1 h-full ${surah.revelationType === 'Meccan'
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                  }`}></div>

                {/* Content */}
                <div className="pr-12">
                  <h3 className="font-arabic text-2xl text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {surah.name}
                  </h3>
                  <p className="font-semibold text-zinc-700 dark:text-zinc-300">
                    {surah.englishName}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {frenchNames[surah.number] || surah.englishNameTranslation}
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-zinc-400">
                    <span>{surah.numberOfAyahs} versets</span>
                    <span>•</span>
                    <span className={`px-2 py-0.5 rounded-full ${surah.revelationType === 'Meccan'
                        ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                        : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      }`}>
                      {surah.revelationType === 'Meccan' ? 'Mecquoise' : 'Médinoise'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredSurahs.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl mb-4 block">🔍</span>
            <p className="text-zinc-500 dark:text-zinc-400">
              Aucune sourate trouvée pour "{searchQuery}"
            </p>
          </div>
        )}

        {/* Source Attribution */}
        <div className="mt-8 text-center text-sm text-zinc-400">
          <p>Source : <a href="https://alquran.cloud" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">Al-Quran Cloud API</a></p>
        </div>
      </div>
    </div>
  );
}
