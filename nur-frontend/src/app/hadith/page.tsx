'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { HADITH_COLLECTIONS, HADITH_DATA, getHadithsByCollection, searchHadiths, Hadith } from '@/data/hadiths';
import { SUNNAH_COLLECTIONS } from '@/services/sunnah-api';

export default function HadithPage() {
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('nur-favorite-hadiths');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Filter hadiths based on selection
  const displayedHadiths = useMemo(() => {
    let result: Hadith[] = [];

    if (searchQuery.trim()) {
      result = searchHadiths(searchQuery);
    } else if (selectedCollection) {
      result = getHadithsByCollection(selectedCollection);
    } else {
      result = HADITH_DATA;
    }

    if (showFavoritesOnly) {
      result = result.filter(h => favorites.includes(h.id));
    }

    return result;
  }, [selectedCollection, searchQuery, showFavoritesOnly, favorites]);

  // Toggle favorite
  const toggleFavorite = (hadithId: string) => {
    const newFavorites = favorites.includes(hadithId)
      ? favorites.filter(id => id !== hadithId)
      : [...favorites, hadithId];

    setFavorites(newFavorites);
    localStorage.setItem('nur-favorite-hadiths', JSON.stringify(newFavorites));
  };

  // Copy hadith
  const copyHadith = (hadith: Hadith) => {
    const text = `${hadith.arabic}\n\n"${hadith.translation}"\n\nRapporté par ${hadith.narrator}\n— ${hadith.reference}`;
    navigator.clipboard.writeText(text);
    // Toast notification could be added here
  };

  // Share hadith
  const shareHadith = async (hadith: Hadith) => {
    const text = `${hadith.arabic}\n\n"${hadith.translation}"\n\n— ${hadith.reference}`;

    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch { }
    } else {
      copyHadith(hadith);
    }
  };

  // Grade badge color
  const getGradeBadgeColor = (grade: string) => {
    switch (grade) {
      case 'sahih':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800';
      case 'hasan':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800';
      default:
        return 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <header className="mb-12 animate-fade-in text-center relative">
          <div className="absolute top-0 left-0">
            <Link href="/" className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
              <span className="text-xl">←</span> Retour
            </Link>
          </div>

          <div className="inline-block p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 mb-4">
            <span className="text-4xl">📚</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent font-arabic">
            الأحاديث النبوية
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Explorez les paroles prophétiques authentiques issues des collections majeures (Sahih Al-Bukhari, Muslim, etc.)
          </p>
        </header>

        {/* Search & Filters */}
        <div className="glass-card p-6 mb-8 animate-fade-in shadow-xl" style={{ animationDelay: '100ms' }}>
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Rechercher un hadith (ex: prière, jeûne, patience)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value) setSelectedCollection(null);
              }}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/50 dark:bg-zinc-800/50 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-lg"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-400 text-xl">
              🔍
            </span>
          </div>

          {/* Collections Chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedCollection(null)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${!selectedCollection && !showFavoritesOnly
                ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg scale-105'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
            >
              Toutes les collections
            </button>
            {HADITH_COLLECTIONS.map((collection) => (
              <button
                key={collection.id}
                onClick={() => {
                  setSelectedCollection(collection.id);
                  setSearchQuery('');
                  setShowFavoritesOnly(false);
                }}
                className={`px-4 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${selectedCollection === collection.id
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg scale-105'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
              >
                <span>{collection.name}</span>
                <span className="text-xs opacity-70 font-arabic">{collection.arabic}</span>
              </button>
            ))}
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-4 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${showFavoritesOnly
                ? 'bg-amber-500 text-white shadow-lg scale-105'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
            >
              ⭐ Favoris ({favorites.length})
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="glass-card p-4 text-center border-b-4 border-amber-500">
            <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-1">
              {displayedHadiths.length}
            </div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Hadiths</div>
          </div>
          <div className="glass-card p-4 text-center border-b-4 border-emerald-500">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
              {HADITH_COLLECTIONS.length}
            </div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Collections</div>
          </div>
          <div className="glass-card p-4 text-center border-b-4 border-purple-500">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
              {favorites.length}
            </div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Favoris</div>
          </div>
          <div className="glass-card p-4 text-center border-b-4 border-blue-500">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
              100%
            </div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Authentique</div>
          </div>
        </div>

        {/* Hadiths Grid */}
        <div className="grid gap-6">
          {displayedHadiths.map((hadith, index) => {
            const isFavorite = favorites.includes(hadith.id);

            return (
              <div
                key={hadith.id}
                className={`glass-card p-6 md:p-8 animate-fade-in relative group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${isFavorite ? 'border-l-4 border-amber-500' : ''
                  }`}
                style={{ animationDelay: `${Math.min((index + 3) * 50, 500)}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getGradeBadgeColor(hadith.grade)}`}>
                      {hadith.gradeLabel}
                    </span>
                    <span className="text-sm font-medium text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                      {hadith.collection}
                    </span>
                    {hadith.chapter && (
                      <span className="text-sm text-zinc-500 flex items-center gap-1">
                        📖 {hadith.chapter}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-mono text-zinc-400 bg-zinc-50 dark:bg-zinc-900 px-2 py-1 rounded">
                    #{hadith.hadithNumber}
                  </span>
                </div>

                {/* Arabic Text */}
                <p className="font-arabic text-2xl md:text-3xl text-right text-zinc-900 dark:text-zinc-100 leading-[2.2] mb-6" dir="rtl">
                  {hadith.arabic}
                </p>

                {/* Translation */}
                <div className="relative pl-6 border-l-2 border-emerald-500/30">
                  <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
                    "{hadith.translation}"
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="text-sm text-zinc-500 font-medium">
                    Rapporté par <span className="text-zinc-800 dark:text-zinc-200">{hadith.narrator}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleFavorite(hadith.id)}
                      className={`p-2 rounded-full transition-all duration-300 ${isFavorite
                        ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                        : 'bg-zinc-100 text-zinc-400 hover:bg-amber-50 hover:text-amber-500 dark:bg-zinc-800 dark:hover:bg-zinc-700'
                        }`}
                      title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    >
                      {isFavorite ? '⭐' : '☆'}
                    </button>
                    <button
                      onClick={() => copyHadith(hadith)}
                      className="p-2 rounded-full bg-zinc-100 text-zinc-400 hover:bg-emerald-50 hover:text-emerald-600 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-all duration-300"
                      title="Copier le texte"
                    >
                      📋
                    </button>
                    <button
                      onClick={() => shareHadith(hadith)}
                      className="p-2 rounded-full bg-zinc-100 text-zinc-400 hover:bg-blue-50 hover:text-blue-600 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-all duration-300"
                      title="Partager"
                    >
                      🔗
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {displayedHadiths.length === 0 && (
          <div className="text-center py-20 glass-card">
            <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Aucun hadith trouvé
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
              {showFavoritesOnly
                ? 'Vous n\'avez pas encore ajouté de hadiths à vos favoris.'
                : searchQuery
                  ? `Aucun résultat pour "${searchQuery}". Essayez d'autres mots-clés.`
                  : 'Aucun hadith disponible dans cette collection pour le moment.'}
            </p>
            {showFavoritesOnly && (
              <button
                onClick={() => setShowFavoritesOnly(false)}
                className="mt-6 px-6 py-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-colors"
              >
                Voir tous les hadiths
              </button>
            )}
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-12 text-center text-zinc-500 text-sm">
          <p>Toutes les données proviennent de sources authentiques vérifiées (Sunnah.com)</p>
          <div className="flex justify-center gap-4 mt-4 opacity-50">
            {SUNNAH_COLLECTIONS.slice(0, 5).map(col => (
              <span key={col.id} className="text-xs">{col.name}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
