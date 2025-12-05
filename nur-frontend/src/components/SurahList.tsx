'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Surah {
  id: number;
  name: string;
  englishName: string;
  revelationType: string;
  verses: number;
}

interface SurahListProps {
  surahs: Surah[];
  loading: boolean;
  error: string | null;
}

export default function SurahList({ surahs, loading, error }: SurahListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRevelation, setFilterRevelation] = useState('all');

  const filteredSurahs = surahs.filter(surah => {
    const matchesSearch = surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         surah.name.includes(searchTerm);
    const matchesRevelation = filterRevelation === 'all' || 
                             surah.revelationType.toLowerCase() === filterRevelation.toLowerCase();
    return matchesSearch && matchesRevelation;
  });

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-zinc-500">Chargement des sourates...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center mb-8">
        <div className="text-red-600 dark:text-red-400 mb-4">{error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Rechercher une sourate..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        />
        <select
          value={filterRevelation}
          onChange={(e) => setFilterRevelation(e.target.value)}
          className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        >
          <option value="all">Toutes les révélations</option>
          <option value="meccan">Mecquoise</option>
          <option value="medinan">Médinoise</option>
        </select>
      </div>

      {/* Surah Grid */}
      <div className="grid gap-4">
        {filteredSurahs.map((surah) => (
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
    </div>
  );
}
