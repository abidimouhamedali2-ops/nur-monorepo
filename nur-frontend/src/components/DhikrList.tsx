'use client';

import { useState } from 'react';

interface Dhikr {
  id: number;
  category: string;
  subcategory: string;
  arabic: string;
  translation: string;
  transliteration: string;
  count: number;
  source: string;
  benefit: string;
}

interface DhikrListProps {
  adhkar: Dhikr[];
  loading: boolean;
  error: string | null;
}

export default function DhikrList({ adhkar, loading, error }: DhikrListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [counters, setCounters] = useState<{ [key: number]: number }>({});

  const categories = [...new Set(adhkar.map(d => d.category))];

  const filteredAdhkar = adhkar.filter(dhikr => {
    const matchesSearch = dhikr.translation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dhikr.arabic.includes(searchTerm) ||
                         dhikr.transliteration.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || 
                           dhikr.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const incrementCounter = (id: number, maxCount: number) => {
    setCounters(prev => ({
      ...prev,
      [id]: Math.min((prev[id] || 0) + 1, maxCount)
    }));
  };

  const resetCounter = (id: number) => {
    setCounters(prev => ({
      ...prev,
      [id]: 0
    }));
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-zinc-500">Chargement des adhkar...</div>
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
          placeholder="Rechercher un dhikr..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
        >
          <option value="all">Toutes les catégories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Dhikr Grid */}
      <div className="grid gap-4">
        {filteredAdhkar.map((dhikr) => (
          <div
            key={dhikr.id}
            className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100 dark:border-zinc-700"
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                {dhikr.category}
              </span>
              <span className="ml-2 inline-block px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm">
                {dhikr.count}x
              </span>
            </div>
            
            <div className="text-right text-2xl leading-loose font-arabic mb-4 text-zinc-900 dark:text-zinc-100">
              {dhikr.arabic}
            </div>
            
            <div className="text-zinc-700 dark:text-zinc-300 mb-2 italic">
              {dhikr.translation}
            </div>
            
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-3 italic">
              {dhikr.transliteration}
            </div>
            
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              <strong>Source:</strong> {dhikr.source}
            </div>
            
            <div className="text-sm text-amber-700 dark:text-amber-300 mb-4">
              <strong>Bienfait:</strong> {dhikr.benefit}
            </div>
            
            {/* Counter */}
            <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-700 rounded-lg p-3">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => incrementCounter(dhikr.id, dhikr.count)}
                  className="w-10 h-10 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition-colors font-bold"
                >
                  +
                </button>
                <div className="text-center">
                  <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                    {counters[dhikr.id] || 0}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    / {dhikr.count}
                  </div>
                </div>
                <button
                  onClick={() => resetCounter(dhikr.id)}
                  className="w-8 h-8 bg-zinc-300 dark:bg-zinc-600 text-zinc-700 dark:text-zinc-300 rounded-full hover:bg-zinc-400 dark:hover:bg-zinc-500 transition-colors text-sm"
                >
                  ⟲
                </button>
              </div>
              
              {counters[dhikr.id] === dhikr.count && (
                <div className="text-green-600 dark:text-green-400 text-sm font-medium">
                  ✅ Complété!
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
