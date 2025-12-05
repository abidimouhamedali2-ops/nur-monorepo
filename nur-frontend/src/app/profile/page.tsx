'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Favorite {
  type: 'verse' | 'hadith' | 'dhikr';
  id: string;
  title: string;
  content: string;
  addedAt: string;
}

interface LastRead {
  surah: number;
  surahName: string;
  verse: number;
}

interface UserPreferences {
  language: string;
  defaultCity: string;
  reciter: string;
  translation: string;
  notificationsEnabled: boolean;
  fontSize: 'small' | 'medium' | 'large';
}

const defaultPreferences: UserPreferences = {
  language: 'fr',
  defaultCity: 'Paris',
  reciter: 'mishary',
  translation: 'fr.hamidullah',
  notificationsEnabled: false,
  fontSize: 'medium',
};

export default function ProfilePage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [lastRead, setLastRead] = useState<LastRead | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [activeTab, setActiveTab] = useState<'profile' | 'favorites' | 'settings'>('profile');
  const [saved, setSaved] = useState(false);
  const [theme, setThemeState] = useState<'light' | 'dark' | 'system'>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Load data from localStorage
    const savedFavorites = localStorage.getItem('nur-favorites');
    const savedLastRead = localStorage.getItem('nur-last-read');
    const savedPreferences = localStorage.getItem('nur-preferences');
    const savedTheme = localStorage.getItem('nur-theme') as 'light' | 'dark' | 'system' | null;

    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    if (savedLastRead) setLastRead(JSON.parse(savedLastRead));
    if (savedPreferences) setPreferences({ ...defaultPreferences, ...JSON.parse(savedPreferences) });
    if (savedTheme) setThemeState(savedTheme);
  }, []);

  const setTheme = (newTheme: 'light' | 'dark' | 'system') => {
    setThemeState(newTheme);
    localStorage.setItem('nur-theme', newTheme);

    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const savePreferences = (newPrefs: Partial<UserPreferences>) => {
    const updated = { ...preferences, ...newPrefs };
    setPreferences(updated);
    localStorage.setItem('nur-preferences', JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const removeFavorite = (id: string) => {
    const updated = favorites.filter(f => f.id !== id);
    setFavorites(updated);
    localStorage.setItem('nur-favorites', JSON.stringify(updated));
  };

  const clearAllData = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer toutes vos données ? Cette action est irréversible.')) {
      localStorage.removeItem('nur-favorites');
      localStorage.removeItem('nur-last-read');
      localStorage.removeItem('nur-preferences');
      localStorage.removeItem('nur-theme');
      setFavorites([]);
      setLastRead(null);
      setPreferences(defaultPreferences);
      setTheme('system');
    }
  };

  const stats = {
    totalFavorites: favorites.length,
    versesRead: lastRead ? 1 : 0,
    daysActive: 1,
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 flex items-center justify-center">
        <div className="text-zinc-500">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/25">
            <span className="text-white text-4xl">👤</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
            Mon Profil
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            Gérez vos préférences et favoris
          </p>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {stats.totalFavorites}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Favoris</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.versesRead}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Sourate lue</div>
          </div>
          <div className="glass-card p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {stats.daysActive}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Jour(s) actif</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'profile', label: 'Profil', icon: '👤' },
            { id: 'favorites', label: 'Favoris', icon: '⭐' },
            { id: 'settings', label: 'Paramètres', icon: '⚙️' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-white shadow-lg'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="glass-card p-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Informations du profil
              </h2>

              {/* Last Read */}
              {lastRead && (
                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                  <h3 className="text-sm font-medium text-amber-800 dark:text-amber-300 mb-2">
                    Dernière lecture
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Sourate {lastRead.surahName}
                      </p>
                      <p className="text-sm text-zinc-500">Verset {lastRead.verse}</p>
                    </div>
                    <Link
                      href={`/quran/${lastRead.surah}`}
                      className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm hover:bg-amber-700 transition-colors"
                    >
                      Continuer
                    </Link>
                  </div>
                </div>
              )}

              {/* Quick Links */}
              <div>
                <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  Accès rapide
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/quran"
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                  >
                    <span className="text-2xl">📖</span>
                    <span className="font-medium">Coran</span>
                  </Link>
                  <Link
                    href="/hadith"
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                  >
                    <span className="text-2xl">📚</span>
                    <span className="font-medium">Hadith</span>
                  </Link>
                  <Link
                    href="/adhkar"
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                  >
                    <span className="text-2xl">🤲</span>
                    <span className="font-medium">Adhkar</span>
                  </Link>
                  <Link
                    href="/prayer-times"
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                  >
                    <span className="text-2xl">🕌</span>
                    <span className="font-medium">Prières</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Mes Favoris ({favorites.length})
              </h2>

              {favorites.length === 0 ? (
                <div className="text-center py-12">
                  <span className="text-4xl mb-4 block">⭐</span>
                  <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                    Vous n'avez pas encore de favoris
                  </p>
                  <Link
                    href="/quran"
                    className="inline-block px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Explorer le Coran
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {favorites.map((fav) => (
                    <div
                      key={fav.id}
                      className="flex items-start justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full">
                            {fav.type === 'verse' ? 'Verset' : fav.type === 'hadith' ? 'Hadith' : 'Dhikr'}
                          </span>
                          <span className="text-xs text-zinc-400">{fav.title}</span>
                        </div>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 line-clamp-2">
                          {fav.content}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFavorite(fav.id)}
                        className="ml-4 p-2 text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Paramètres
              </h2>

              {saved && (
                <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-xl text-sm">
                  ✓ Préférences sauvegardées
                </div>
              )}

              {/* Theme */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Thème
                </label>
                <div className="flex gap-2">
                  {[
                    { value: 'light', label: 'Clair', icon: '☀️' },
                    { value: 'dark', label: 'Sombre', icon: '🌙' },
                    { value: 'system', label: 'Système', icon: '💻' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTheme(option.value as 'light' | 'dark' | 'system')}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all ${theme === option.value
                          ? 'bg-amber-500 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                        }`}
                    >
                      <span>{option.icon}</span>
                      <span className="text-sm">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Langue
                </label>
                <select
                  value={preferences.language}
                  onChange={(e) => savePreferences({ language: e.target.value })}
                  className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                >
                  <option value="fr">Français</option>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>

              {/* Default City */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Ville par défaut (horaires de prière)
                </label>
                <select
                  value={preferences.defaultCity}
                  onChange={(e) => savePreferences({ defaultCity: e.target.value })}
                  className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                >
                  <option value="Paris">Paris, France</option>
                  <option value="Lyon">Lyon, France</option>
                  <option value="Marseille">Marseille, France</option>
                  <option value="Casablanca">Casablanca, Maroc</option>
                  <option value="Tunis">Tunis, Tunisie</option>
                  <option value="Riyad">Riyad, Arabie Saoudite</option>
                </select>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Taille du texte arabe
                </label>
                <div className="flex gap-2">
                  {[
                    { value: 'small', label: 'Petit' },
                    { value: 'medium', label: 'Moyen' },
                    { value: 'large', label: 'Grand' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => savePreferences({ fontSize: option.value as 'small' | 'medium' | 'large' })}
                      className={`flex-1 px-4 py-2 rounded-xl transition-all ${preferences.fontSize === option.value
                          ? 'bg-emerald-500 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                        }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Danger Zone */}
              <div className="pt-6 border-t border-zinc-200 dark:border-zinc-700">
                <h3 className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
                  Zone de danger
                </h3>
                <button
                  onClick={clearAllData}
                  className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                >
                  Supprimer toutes mes données
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
