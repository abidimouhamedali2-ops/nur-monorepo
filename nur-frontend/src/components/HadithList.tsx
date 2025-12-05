'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Hadith {
  id: number;
  collection: string;
  book: string;
  chapter: string;
  arabic: string;
  translation: string;
  narrator: string;
  reference: string;
  grade: string;
}

interface HadithListProps {
  hadiths: Hadith[];
  loading: boolean;
  error: string | null;
}

export default function HadithList({ hadiths, loading, error }: HadithListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCollection, setFilterCollection] = useState('all');

  const collections = [...new Set(hadiths.map(h => h.collection))];

  const filteredHadiths = hadiths.filter(hadith => {
    const matchesSearch = hadith.translation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hadith.arabic.includes(searchTerm) ||
                         hadith.narrator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCollection = filterCollection === 'all' || 
                             hadith.collection === filterCollection;
    return matchesSearch && matchesCollection;
  });

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-zinc-500">Chargement des hadiths...</div>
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
          placeholder="Rechercher un hadith..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        />
        <select
          value={filterCollection}
          onChange={(e) => setFilterCollection(e.target.value)}
          className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        >
          <option value="all">Toutes les collections</option>
          {collections.map(collection => (
            <option key={collection} value={collection}>{collection}</option>
          ))}
        </select>
      </div>

      {/* Hadith Grid */}
      <div className="grid gap-6">
        {filteredHadiths.map((hadith) => (
          <div
            key={hadith.id}
            className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 dark:border-zinc-700"
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full text-sm font-medium">
                {hadith.collection}
              </span>
              <span className="ml-2 inline-block px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm">
                {hadith.grade}
              </span>
            </div>
            
            <div className="text-right text-2xl leading-loose font-arabic mb-4 text-zinc-900 dark:text-zinc-100">
              {hadith.arabic}
            </div>
            
            <div className="text-zinc-700 dark:text-zinc-300 mb-3 italic">
              {hadith.translation}
            </div>
            
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
              <strong>Rapporteur:</strong> {hadith.narrator}
            </div>
            
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              <strong>Référence:</strong> {hadith.reference} • {hadith.book}
            </div>
            
            <Link
              href={`/hadith/${hadith.id}`}
              className="inline-block mt-4 text-emerald-600 hover:text-emerald-700 transition-colors text-sm font-medium"
            >
              Voir les détails →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
