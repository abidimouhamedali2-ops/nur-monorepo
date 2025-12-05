'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_ENDPOINTS } from '@/config/api';

interface PrayerTimes {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  date: string;
  location: {
    latitude: number;
    longitude: number;
    method: string;
  };
}

const cities = {
  'Paris, France': { lat: 48.8566, lon: 2.3522 },
  'Lyon, France': { lat: 45.7640, lon: 4.8357 },
  'Marseille, France': { lat: 43.2965, lon: 5.3698 },
  'Casablanca, Maroc': { lat: 33.5731, lon: -7.5898 },
};

export default function PrayerPage() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [selectedCity, setSelectedCity] = useState('Paris, France');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      setLoading(true);
      setError(null);
      
      const coords = cities[selectedCity as keyof typeof cities];
      try {
        const res = await fetch(API_ENDPOINTS.PRAYER.TIMES(coords.lat, coords.lon, 'ISNA'));
        if (!res.ok) throw new Error('Failed to fetch prayer times');
        const data = await res.json();
        setPrayerTimes(data);
      } catch (err) {
        console.error('Failed to load prayer times:', err);
        setError('Impossible de charger les horaires de prière');
        // Fallback to static times
        setPrayerTimes({
          fajr: '06:15',
          dhuhr: '13:30',
          asr: '16:45',
          maghrib: '19:00',
          isha: '20:30',
          date: new Date().toISOString().split('T')[0],
          location: { latitude: coords.lat, longitude: coords.lon, method: 'ISNA' },
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, [selectedCity]);

  const getCurrentPrayer = () => {
    if (!prayerTimes) return null;
    
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
      { name: 'Fajr', time: prayerTimes.fajr, color: 'amber' },
      { name: 'Dhuhr', time: prayerTimes.dhuhr, color: 'emerald' },
      { name: 'Asr', time: prayerTimes.asr, color: 'blue' },
      { name: 'Maghrib', time: prayerTimes.maghrib, color: 'orange' },
      { name: 'Isha', time: prayerTimes.isha, color: 'indigo' },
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

  const currentPrayer = getCurrentPrayer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Accueil
          </Link>
          <h1 className="text-4xl font-bold mb-2">Horaires de prière</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Consultez les horaires des prières pour votre ville
          </p>
        </header>

        {/* City Selector */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg mb-8 border border-zinc-200 dark:border-zinc-700">
          <label className="block text-sm font-medium mb-2">Sélectionnez votre ville</label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full p-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700"
          >
            {Object.keys(cities).map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Current Prayer */}
        {currentPrayer && (
          <div className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl p-6 shadow-lg mb-8">
            <h2 className="text-2xl font-bold mb-2">Prochaine prière</h2>
            <div className="text-3xl font-bold">{currentPrayer.name}</div>
            <div className="text-lg opacity-90">{currentPrayer.time}</div>
          </div>
        )}

        {/* Prayer Times */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-zinc-500">Chargement des horaires...</div>
          </div>
        ) : error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
            <div className="text-red-600 dark:text-red-400">{error}</div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
              Vérifiez que le backend est en cours d'exécution
            </p>
          </div>
        ) : prayerTimes ? (
          <div className="grid gap-4">
            {[
              { name: 'Fajr', time: prayerTimes.fajr, color: 'amber', icon: '🌅' },
              { name: 'Dhuhr', time: prayerTimes.dhuhr, color: 'emerald', icon: '☀️' },
              { name: 'Asr', time: prayerTimes.asr, color: 'blue', icon: '🌤️' },
              { name: 'Maghrib', time: prayerTimes.maghrib, color: 'orange', icon: '🌇' },
              { name: 'Isha', time: prayerTimes.isha, color: 'indigo', icon: '🌙' },
            ].map((prayer) => (
              <div
                key={prayer.name}
                className={`bg-gradient-to-r from-${prayer.color}-50 to-${prayer.color}-100 dark:from-${prayer.color}-900/20 dark:to-${prayer.color}-800/20 rounded-xl p-6 border border-${prayer.color}-200 dark:border-${prayer.color}-700`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{prayer.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold">{prayer.name}</h3>
                      <p className="text-zinc-600 dark:text-zinc-400">Heure de prière</p>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                    {prayer.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {/* Info */}
        <div className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>Méthode de calcul : ISNA</p>
          <p className="mt-1">
            {prayerTimes?.date && `Date : ${new Date(prayerTimes.date).toLocaleDateString('fr-FR')}`}
          </p>
        </div>
      </div>
    </div>
  );
}
