'use client';

import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 min-h-screen">
      <div className="p-6">
        <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
          Navigation
        </h3>
        <nav className="space-y-2">
          <Link
            href="/quran"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">📖</span>
            <span className="font-medium">Qur’an</span>
          </Link>
          <Link
            href="/hadith"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">📚</span>
            <span className="font-medium">Hadith</span>
          </Link>
          <Link
            href="/adhkar"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">📿</span>
            <span className="font-medium">Adhkar</span>
          </Link>
          <Link
            href="/ai"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">🤖</span>
            <span className="font-medium">Assistant IA</span>
          </Link>
          <Link
            href="/prayer-times"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">🕌</span>
            <span className="font-medium">Prières</span>
          </Link>
          <Link
            href="/profile"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <span className="text-xl">👤</span>
            <span className="font-medium">Profil</span>
          </Link>
        </nav>

        <div className="mt-8">
          <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
            Rapide
          </h3>
          <div className="space-y-2">
            <Link
              href="/quran/1"
              className="block px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Al-Fatiha
            </Link>
            <Link
              href="/quran/2"
              className="block px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Al-Baqarah
            </Link>
            <Link
              href="/hadith/bukhari"
              className="block px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Sahih al-Bukhari
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
