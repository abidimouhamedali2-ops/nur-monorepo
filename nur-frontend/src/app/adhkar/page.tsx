'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ADHKAR_CATEGORIES, ADHKAR_DATA, getAdhkarByCategory, Dhikr } from '@/data/adhkar';

export default function AdhkarPage() {
  const [selectedCategory, setSelectedCategory] = useState('morning');
  const [adhkar, setAdhkar] = useState<Dhikr[]>([]);
  const [counters, setCounters] = useState<Record<string, number>>({});
  const [completedDhikrs, setCompletedDhikrs] = useState<string[]>([]);
  const [showArabicOnly, setShowArabicOnly] = useState(false);

  // Load data when category changes
  useEffect(() => {
    const categoryAdhkar = getAdhkarByCategory(selectedCategory);
    setAdhkar(categoryAdhkar);

    // Initialize counters
    const initialCounters: Record<string, number> = {};
    categoryAdhkar.forEach(d => {
      initialCounters[d.id] = 0;
    });
    setCounters(initialCounters);
  }, [selectedCategory]);

  // Load completed from localStorage
  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem('nur-adhkar-completed');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.date === today) {
        setCompletedDhikrs(data.completed);
      } else {
        // Reset for new day
        localStorage.setItem('nur-adhkar-completed', JSON.stringify({ date: today, completed: [] }));
      }
    }
  }, []);

  // Save completed to localStorage
  const saveCompleted = (completed: string[]) => {
    const today = new Date().toDateString();
    localStorage.setItem('nur-adhkar-completed', JSON.stringify({ date: today, completed }));
  };

  // Increment counter
  const incrementCounter = (dhikr: Dhikr) => {
    const currentCount = counters[dhikr.id] || 0;

    if (currentCount < dhikr.repeat) {
      const newCount = currentCount + 1;
      setCounters(prev => ({ ...prev, [dhikr.id]: newCount }));

      // Mark as completed when reaching target
      if (newCount >= dhikr.repeat && !completedDhikrs.includes(dhikr.id)) {
        const newCompleted = [...completedDhikrs, dhikr.id];
        setCompletedDhikrs(newCompleted);
        saveCompleted(newCompleted);
      }
    }
  };

  // Reset counter
  const resetCounter = (dhikrId: string) => {
    setCounters(prev => ({ ...prev, [dhikrId]: 0 }));
    const newCompleted = completedDhikrs.filter(id => id !== dhikrId);
    setCompletedDhikrs(newCompleted);
    saveCompleted(newCompleted);
  };

  // Calculate progress
  const getCategoryProgress = () => {
    const categoryAdhkar = getAdhkarByCategory(selectedCategory);
    const completed = categoryAdhkar.filter(d => completedDhikrs.includes(d.id)).length;
    return { completed, total: categoryAdhkar.length };
  };

  const progress = getCategoryProgress();

  // Get current time-appropriate category
  const getRecommendedCategory = () => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 12) return 'morning';
    if (hour >= 18 || hour < 4) return 'evening';
    return 'general';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8 animate-fade-in">
          <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Accueil
          </Link>
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
              الأذكار
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Évocations et invocations quotidiennes
            </p>
          </div>
        </header>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 animate-fade-in" style={{ animationDelay: '100ms' }}>
          {ADHKAR_CATEGORIES.map((cat) => {
            const isRecommended = cat.id === getRecommendedCategory();
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg'
                    : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                  }`}
              >
                <span className="text-xl">{cat.icon}</span>
                <span>{cat.name}</span>
                {isRecommended && selectedCategory !== cat.id && (
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="glass-card p-4 mb-6 animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Progression : {progress.completed}/{progress.total} complétés
            </span>
            <span className="text-sm text-zinc-500">
              {Math.round((progress.completed / progress.total) * 100) || 0}%
            </span>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-amber-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(progress.completed / progress.total) * 100 || 0}%` }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <button
            onClick={() => setShowArabicOnly(!showArabicOnly)}
            className={`px-4 py-2 rounded-xl text-sm transition-all ${showArabicOnly
                ? 'bg-amber-500 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
          >
            {showArabicOnly ? 'Afficher traductions' : 'Arabe uniquement'}
          </button>
          <div className="text-sm text-zinc-500">
            Source: حصن المسلم (Hisnul Muslim)
          </div>
        </div>

        {/* Adhkar List */}
        <div className="space-y-4">
          {adhkar.map((dhikr, index) => {
            const count = counters[dhikr.id] || 0;
            const isCompleted = completedDhikrs.includes(dhikr.id);
            const progressPercent = (count / dhikr.repeat) * 100;

            return (
              <div
                key={dhikr.id}
                className={`glass-card p-6 relative overflow-hidden animate-fade-in ${isCompleted ? 'border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : ''
                  }`}
                style={{ animationDelay: `${(index + 3) * 50}ms` }}
              >
                {/* Progress indicator */}
                <div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>

                {/* Completed Badge */}
                {isCompleted && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-500 text-white text-xs rounded-full flex items-center gap-1">
                    <span>✓</span> Complété
                  </div>
                )}

                {/* Arabic Text */}
                <p className="font-arabic text-2xl md:text-3xl text-right text-zinc-900 dark:text-zinc-100 leading-loose mb-4">
                  {dhikr.arabic}
                </p>

                {!showArabicOnly && (
                  <>
                    {/* Transliteration */}
                    <p className="text-sm text-amber-700 dark:text-amber-400 italic mb-2">
                      {dhikr.transliteration}
                    </p>

                    {/* Translation */}
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                      {dhikr.translation}
                    </p>
                  </>
                )}

                {/* Benefit */}
                {dhikr.benefit && !showArabicOnly && (
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl mb-4">
                    <p className="text-sm text-emerald-700 dark:text-emerald-400">
                      💡 {dhikr.benefit}
                    </p>
                  </div>
                )}

                {/* Counter Section */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-700">
                  <div className="flex items-center gap-4">
                    {/* Counter Display */}
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${isCompleted ? 'text-emerald-600' : 'text-amber-600 dark:text-amber-400'
                        }`}>
                        {count}
                      </div>
                      <div className="text-xs text-zinc-500">/{dhikr.repeat}</div>
                    </div>

                    {/* Counter Button */}
                    <button
                      onClick={() => incrementCounter(dhikr)}
                      disabled={isCompleted}
                      className={`adhkar-counter w-16 h-16 rounded-full text-2xl transition-all ${isCompleted
                          ? 'bg-emerald-500 text-white cursor-default'
                          : 'bg-gradient-to-br from-amber-400 to-amber-500 text-white hover:shadow-lg hover:shadow-amber-500/25 active:scale-95'
                        }`}
                    >
                      {isCompleted ? '✓' : '+'}
                    </button>

                    {/* Reset Button */}
                    {count > 0 && (
                      <button
                        onClick={() => resetCounter(dhikr.id)}
                        className="text-zinc-400 hover:text-red-500 transition-colors text-sm"
                      >
                        Réinitialiser
                      </button>
                    )}
                  </div>

                  {/* Reference */}
                  <div className="text-right">
                    <div className="text-xs text-zinc-400">
                      {dhikr.reference}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {adhkar.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl mb-4 block">🤲</span>
            <p className="text-zinc-500 dark:text-zinc-400">
              Aucun dhikr dans cette catégorie
            </p>
          </div>
        )}

        {/* Source Attribution */}
        <div className="mt-8 glass-card p-6 text-center">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            Source des Adhkar
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            حصن المسلم من أذكار الكتاب والسنة
          </p>
          <p className="text-sm text-zinc-500">
            Hisnul Muslim (La Forteresse du Musulman) - par Sa'id ibn Ali ibn Wahf Al-Qahtani
          </p>
        </div>
      </div>
    </div>
  );
}
