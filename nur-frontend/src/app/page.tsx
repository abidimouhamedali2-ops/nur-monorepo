'use client';

import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { API_ENDPOINTS } from '@/config/api';

interface PrayerTimes {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

interface LastRead {
  surah: number;
  surahName: string;
  ayah: number;
  date: string;
}

interface LocationInfo {
  city: string;
  country: string;
}

export default function HomePage() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [location, setLocation] = useState<LocationInfo | null>(null);
  const [lastRead, setLastRead] = useState<LastRead | null>(null);
  const [loadingPrayer, setLoadingPrayer] = useState(true);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [hijriDate, setHijriDate] = useState<string>('');

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Fetch prayer times with geolocation
  const fetchPrayerTimes = useCallback(async (lat: number, lon: number) => {
    try {
      const response = await fetch(API_ENDPOINTS.PRAYER.BY_COORDINATES(lat, lon, 3));

      if (response.ok) {
        const data = await response.json();
        if (data.code === 200 && data.data) {
          setPrayerTimes({
            Fajr: data.data.timings.Fajr.split(' ')[0],
            Dhuhr: data.data.timings.Dhuhr.split(' ')[0],
            Asr: data.data.timings.Asr.split(' ')[0],
            Maghrib: data.data.timings.Maghrib.split(' ')[0],
            Isha: data.data.timings.Isha.split(' ')[0],
          });
          setHijriDate(`${data.data.date.hijri.day} ${data.data.date.hijri.month.ar} ${data.data.date.hijri.year}`);
        }
      }
    } catch (err) {
      console.error('Prayer times error:', err);
    } finally {
      setLoadingPrayer(false);
    }
  }, []);

  // Reverse geocoding
  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`,
        { headers: { 'Accept-Language': 'fr' } }
      );
      const data = await response.json();
      setLocation({
        city: data.address?.city || data.address?.town || data.address?.village || 'Lieu inconnu',
        country: data.address?.country || ''
      });
    } catch {
      setLocation({ city: 'Paris', country: 'France' });
    }
  };

  useEffect(() => {
    // Load last read from localStorage
    const savedLastRead = localStorage.getItem('nur-last-read');
    if (savedLastRead) {
      setLastRead(JSON.parse(savedLastRead));
    }

    // Get geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await reverseGeocode(latitude, longitude);
          await fetchPrayerTimes(latitude, longitude);
        },
        () => {
          // Fallback to Paris
          setLocation({ city: 'Paris', country: 'France' });
          fetchPrayerTimes(48.8566, 2.3522);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setLocation({ city: 'Paris', country: 'France' });
      fetchPrayerTimes(48.8566, 2.3522);
    }
  }, [fetchPrayerTimes]);

  const quickActions = [
    {
      name: "Qur'an",
      description: 'Lire le Saint Coran',
      href: '/quran',
      icon: '📖',
      gradient: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30'
    },
    {
      name: 'Hadith',
      description: 'Paroles du Prophète ﷺ',
      href: '/hadith',
      icon: '📚',
      gradient: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30'
    },
    {
      name: 'Adhkar',
      description: 'Évocations quotidiennes',
      href: '/adhkar',
      icon: '🤲',
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30'
    },
    {
      name: 'Horaires',
      description: 'Heures de prière',
      href: '/prayer-times',
      icon: '🕌',
      gradient: 'from-rose-500 to-pink-500',
      bgColor: 'bg-rose-50 dark:bg-rose-950/30'
    },
    {
      name: 'À propos',
      description: 'En savoir plus',
      href: '/about',
      icon: 'ℹ️',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    },
    {
      name: 'Profil',
      description: 'Vos préférences',
      href: '/profile',
      icon: '👤',
      gradient: 'from-zinc-500 to-slate-500',
      bgColor: 'bg-zinc-100 dark:bg-zinc-800/50'
    },
  ];

  const dailyVerse = {
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translation: 'Certes, Allah est avec les patients.',
    reference: 'Sourate Al-Baqarah (2:153)'
  };

  const getCurrentPrayer = () => {
    if (!prayerTimes) return null;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const prayers = [
      { name: 'Fajr', time: prayerTimes.Fajr, icon: '🌅' },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr, icon: '☀️' },
      { name: 'Asr', time: prayerTimes.Asr, icon: '🌤️' },
      { name: 'Maghrib', time: prayerTimes.Maghrib, icon: '🌇' },
      { name: 'Isha', time: prayerTimes.Isha, icon: '🌙' },
    ];

    for (let i = 0; i < prayers.length; i++) {
      const [hours, minutes] = prayers[i].time.split(':').map(Number);
      const prayerMinutes = hours * 60 + minutes;

      if (currentMinutes < prayerMinutes) {
        return prayers[i];
      }
    }

    return prayers[0]; // Return Fajr if all prayers have passed
  };

  const nextPrayer = getCurrentPrayer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 islamic-pattern">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Hero Section */}
        <header className="text-center py-12 animate-fade-in">
          {/* Bismillah */}
          <div className="font-arabic text-3xl md:text-4xl text-amber-600 dark:text-amber-400 mb-4 animate-float">
            ﷽
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-amber-600 via-emerald-600 to-amber-600 dark:from-amber-400 dark:via-emerald-400 dark:to-amber-400 bg-clip-text text-transparent">
              Bienvenue sur Nūr
            </span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Votre compagnon spirituel numérique pour le Coran, les hadiths, les adhkar et les horaires de prière
          </p>

          {/* Date & Time */}
          <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-sm text-zinc-500 dark:text-zinc-400">
            <span>{currentTime.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="hidden md:inline">•</span>
            <span>{currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
            {hijriDate && (
              <>
                <span className="hidden md:inline">•</span>
                <span className="font-arabic">{hijriDate}</span>
              </>
            )}
          </div>
        </header>

        {/* Daily Verse */}
        <div className="glass-card p-6 md:p-8 mb-8 text-center relative overflow-hidden animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500"></div>
          <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-4 uppercase tracking-wider">
            ✦ Verset du jour ✦
          </h3>
          <p className="font-arabic text-2xl md:text-3xl text-zinc-900 dark:text-zinc-100 mb-4 leading-relaxed">
            {dailyVerse.arabic}
          </p>
          <p className="text-lg text-zinc-700 dark:text-zinc-300 italic mb-2">
            "{dailyVerse.translation}"
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {dailyVerse.reference}
          </p>
        </div>

        {/* Next Prayer & Last Read Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Next Prayer */}
          {nextPrayer && (
            <div className="glass-card p-6 relative overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/5 dark:to-teal-500/5"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    Prochaine prière
                  </h3>
                  {location && (
                    <span className="text-xs text-zinc-500">
                      📍 {location.city}
                    </span>
                  )}
                </div>
                {loadingPrayer ? (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-700 animate-pulse"></div>
                    <div>
                      <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse mb-2"></div>
                      <div className="h-8 w-16 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse"></div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{nextPrayer.icon}</div>
                    <div>
                      <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                        {nextPrayer.name}
                      </div>
                      <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                        {nextPrayer.time}
                      </div>
                    </div>
                  </div>
                )}
                <Link href="/prayer-times" className="inline-block mt-4 text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
                  Voir tous les horaires →
                </Link>
              </div>
            </div>
          )}

          {/* Last Read */}
          <div className="glass-card p-6 relative overflow-hidden animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-500/5 dark:to-orange-500/5"></div>
            <div className="relative z-10">
              <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-4">
                Dernière lecture
              </h3>
              {lastRead ? (
                <>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">📖</div>
                    <div>
                      <div className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                        Sourate {lastRead.surahName}
                      </div>
                      <div className="text-zinc-600 dark:text-zinc-400">
                        Verset {lastRead.ayah}
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/quran/${lastRead.surah}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/25 transition-all"
                  >
                    <span>Reprendre la lecture</span>
                    <span>→</span>
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    Commencez votre lecture du Coran
                  </p>
                  <Link
                    href="/quran"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/25 transition-all"
                  >
                    <span>Ouvrir le Coran</span>
                    <span>→</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-500 rounded"></span>
            Accès rapide
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={action.name}
                href={action.href}
                className={`${action.bgColor} glass-card p-6 text-center card-hover border border-transparent hover:border-amber-200 dark:hover:border-amber-800 group`}
                style={{ animationDelay: `${(index + 5) * 50}ms` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {action.icon}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                  {action.name}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Prayer Times Full */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '500ms' }}>
          <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded"></span>
            Horaires de prière
            {location && <span className="text-sm font-normal text-zinc-500">({location.city})</span>}
          </h2>

          {loadingPrayer ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skeleton h-24 rounded-xl"></div>
              ))}
            </div>
          ) : prayerTimes && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: 'Fajr', time: prayerTimes.Fajr, icon: '🌅', arabic: 'الفجر' },
                { name: 'Dhuhr', time: prayerTimes.Dhuhr, icon: '☀️', arabic: 'الظهر' },
                { name: 'Asr', time: prayerTimes.Asr, icon: '🌤️', arabic: 'العصر' },
                { name: 'Maghrib', time: prayerTimes.Maghrib, icon: '🌇', arabic: 'المغرب' },
                { name: 'Isha', time: prayerTimes.Isha, icon: '🌙', arabic: 'العشاء' },
              ].map((prayer) => {
                const isNext = nextPrayer?.name === prayer.name;
                return (
                  <div
                    key={prayer.name}
                    className={`prayer-card glass-card p-4 text-center ${isNext ? 'active ring-2 ring-emerald-500' : ''}`}
                  >
                    <div className="text-2xl mb-2">{prayer.icon}</div>
                    <div className="text-sm font-arabic text-zinc-600 dark:text-zinc-400 mb-1">
                      {prayer.arabic}
                    </div>
                    <div className={`text-xl font-bold ${isNext ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                      {prayer.time}
                    </div>
                    {isNext && (
                      <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                        Prochaine
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Featured Content */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '600ms' }}>
          <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></span>
            À découvrir
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Surah Al-Fatiha */}
            <Link href="/quran/1" className="glass-card p-6 card-hover group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    Al-Fatiha
                  </h3>
                  <p className="text-sm text-zinc-500">L'Ouverture • 7 versets</p>
                </div>
              </div>
              <p className="font-arabic text-lg text-right text-zinc-700 dark:text-zinc-300">
                الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
              </p>
            </Link>

            {/* Ayat Al-Kursi */}
            <Link href="/quran/2#verse-255" className="glass-card p-6 card-hover group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                  255
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    Ayat Al-Kursi
                  </h3>
                  <p className="text-sm text-zinc-500">Al-Baqarah • Verset du Trône</p>
                </div>
              </div>
              <p className="font-arabic text-lg text-right text-zinc-700 dark:text-zinc-300 line-clamp-2">
                اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ
              </p>
            </Link>

            {/* Morning Adhkar */}
            <Link href="/adhkar" className="glass-card p-6 card-hover group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl">
                  🌅
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    Adhkar du matin
                  </h3>
                  <p className="text-sm text-zinc-500">Évocations quotidiennes</p>
                </div>
              </div>
              <p className="font-arabic text-lg text-right text-zinc-700 dark:text-zinc-300">
                سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
