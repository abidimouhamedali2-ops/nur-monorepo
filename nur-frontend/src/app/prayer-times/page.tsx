'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { API_ENDPOINTS, PRAYER_METHODS } from '@/config/api';
import NotificationSettings from '@/components/NotificationSettings';

interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Midnight: string;
}

interface PrayerData {
  timings: PrayerTimes;
  date: {
    readable: string;
    hijri: {
      date: string;
      month: { en: string; ar: string };
      year: string;
      designation: { abbreviated: string };
    };
    gregorian: {
      date: string;
      weekday: { en: string };
    };
  };
  meta: {
    method: { name: string };
    timezone: string;
  };
}

interface LocationInfo {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  countryCode: string;
}

export default function PrayerTimesPage() {
  const [prayerData, setPrayerData] = useState<PrayerData | null>(null);
  const [location, setLocation] = useState<LocationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState(3); // Muslim World League
  const [manualCity, setManualCity] = useState('');
  const [manualCountry, setManualCountry] = useState('');
  const [useManualLocation, setUseManualLocation] = useState(false);
  const [geoPermission, setGeoPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');

  // Fetch prayer times from Aladhan API
  const fetchPrayerTimes = useCallback(async (lat: number, lon: number, method: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_ENDPOINTS.PRAYER.BY_COORDINATES(lat, lon, method));

      if (!response.ok) {
        throw new Error('Erreur lors du chargement des horaires');
      }

      const data = await response.json();

      if (data.code === 200 && data.data) {
        setPrayerData(data.data);
      } else {
        throw new Error('Données invalides reçues');
      }
    } catch (err) {
      console.error('Prayer times error:', err);
      setError('Impossible de charger les horaires de prière. Vérifiez votre connexion internet.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch prayer times by city name
  const fetchPrayerTimesByCity = useCallback(async (city: string, country: string, method: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_ENDPOINTS.PRAYER.BY_CITY(city, country, method));

      if (!response.ok) {
        throw new Error('Erreur lors du chargement des horaires');
      }

      const data = await response.json();

      if (data.code === 200 && data.data) {
        setPrayerData(data.data);
        setLocation({
          latitude: 0,
          longitude: 0,
          city,
          country,
          countryCode: ''
        });
      } else {
        throw new Error('Ville non trouvée');
      }
    } catch (err) {
      console.error('Prayer times error:', err);
      setError('Ville non trouvée. Vérifiez l\'orthographe.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Reverse geocoding to get city name from coordinates
  const reverseGeocode = async (lat: number, lon: number): Promise<LocationInfo> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
        { headers: { 'Accept-Language': 'fr' } }
      );
      const data = await response.json();

      return {
        latitude: lat,
        longitude: lon,
        city: data.address?.city || data.address?.town || data.address?.village || data.address?.municipality || 'Lieu inconnu',
        country: data.address?.country || '',
        countryCode: data.address?.country_code?.toUpperCase() || ''
      };
    } catch {
      return {
        latitude: lat,
        longitude: lon,
        city: 'Lieu inconnu',
        country: '',
        countryCode: ''
      };
    }
  };

  // Get user's geolocation
  const requestGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('La géolocalisation n\'est pas supportée par votre navigateur.');
      setUseManualLocation(true);
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setGeoPermission('granted');

        // Get city name
        const locationInfo = await reverseGeocode(latitude, longitude);
        setLocation(locationInfo);

        // Fetch prayer times
        await fetchPrayerTimes(latitude, longitude, selectedMethod);
      },
      (err) => {
        console.error('Geolocation error:', err);
        setGeoPermission('denied');
        setError('Accès à la localisation refusé. Veuillez entrer votre ville manuellement.');
        setUseManualLocation(true);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, [fetchPrayerTimes, selectedMethod]);

  // Initial load
  useEffect(() => {
    requestGeolocation();
  }, []);

  // Reload when method changes
  useEffect(() => {
    if (location && location.latitude && location.longitude) {
      fetchPrayerTimes(location.latitude, location.longitude, selectedMethod);
    }
  }, [selectedMethod, location, fetchPrayerTimes]);

  // Handle manual city search
  const handleManualSearch = () => {
    if (manualCity && manualCountry) {
      fetchPrayerTimesByCity(manualCity, manualCountry, selectedMethod);
      setUseManualLocation(false);
    }
  };

  // Get current prayer
  const getCurrentPrayer = () => {
    if (!prayerData) return null;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const prayers = [
      { name: 'Fajr', time: prayerData.timings.Fajr, icon: '🌅', color: 'amber' },
      { name: 'Sunrise', time: prayerData.timings.Sunrise, icon: '🌅', color: 'yellow' },
      { name: 'Dhuhr', time: prayerData.timings.Dhuhr, icon: '☀️', color: 'emerald' },
      { name: 'Asr', time: prayerData.timings.Asr, icon: '🌤️', color: 'blue' },
      { name: 'Maghrib', time: prayerData.timings.Maghrib, icon: '🌇', color: 'orange' },
      { name: 'Isha', time: prayerData.timings.Isha, icon: '🌙', color: 'indigo' },
    ];

    for (let i = 0; i < prayers.length; i++) {
      const timeStr = prayers[i].time.replace(' (CET)', '').replace(' (CEST)', '').split(' ')[0];
      const [hours, minutes] = timeStr.split(':').map(Number);
      const prayerMinutes = hours * 60 + minutes;

      if (currentMinutes < prayerMinutes) {
        return { ...prayers[i], timeStr };
      }
    }

    return { ...prayers[0], timeStr: prayers[0].time.split(' ')[0] }; // Fajr tomorrow
  };

  const currentPrayer = getCurrentPrayer();

  // Format time (remove timezone)
  const formatTime = (time: string) => {
    return time.replace(' (CET)', '').replace(' (CEST)', '').split(' ')[0];
  };

  // Popular countries for quick selection
  const popularCountries = [
    { city: 'Paris', country: 'France', flag: '🇫🇷' },
    { city: 'Casablanca', country: 'Morocco', flag: '🇲🇦' },
    { city: 'Tunis', country: 'Tunisia', flag: '🇹🇳' },
    { city: 'Alger', country: 'Algeria', flag: '🇩🇿' },
    { city: 'Le Caire', country: 'Egypt', flag: '🇪🇬' },
    { city: 'Riyad', country: 'Saudi Arabia', flag: '🇸🇦' },
    { city: 'Istanbul', country: 'Turkey', flag: '🇹🇷' },
    { city: 'Dubai', country: 'UAE', flag: '🇦🇪' },
    { city: 'London', country: 'UK', flag: '🇬🇧' },
    { city: 'Bruxelles', country: 'Belgium', flag: '🇧🇪' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8 animate-fade-in">
          <Link href="/" className="text-amber-600 hover:underline mb-4 inline-block">
            ← Accueil
          </Link>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-400 dark:to-emerald-400 bg-clip-text text-transparent">
            Horaires de Prière
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            أوقات الصلاة - Horaires précis basés sur votre localisation
          </p>
        </header>

        {/* Location Info */}
        {location && !useManualLocation && (
          <div className="glass-card p-4 mb-6 flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {location.city}, {location.country}
                </div>
                {prayerData && (
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">
                    {prayerData.date.hijri.date} - {prayerData.date.hijri.month.ar} {prayerData.date.hijri.year}
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setUseManualLocation(true)}
              className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
            >
              Changer de lieu
            </button>
          </div>
        )}

        {/* Manual Location Input */}
        {useManualLocation && (
          <div className="glass-card p-6 mb-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
              Sélectionnez votre ville
            </h3>

            {/* Quick Selection */}
            <div className="mb-4">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">Sélection rapide :</p>
              <div className="flex flex-wrap gap-2">
                {popularCountries.map((loc) => (
                  <button
                    key={`${loc.city}-${loc.country}`}
                    onClick={() => {
                      setManualCity(loc.city);
                      setManualCountry(loc.country);
                      fetchPrayerTimesByCity(loc.city, loc.country, selectedMethod);
                    }}
                    className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors flex items-center gap-1"
                  >
                    <span>{loc.flag}</span>
                    <span>{loc.city}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Manual Input */}
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Ville (ex: Paris)"
                value={manualCity}
                onChange={(e) => setManualCity(e.target.value)}
                className="flex-1 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
              />
              <input
                type="text"
                placeholder="Pays (ex: France)"
                value={manualCountry}
                onChange={(e) => setManualCountry(e.target.value)}
                className="flex-1 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800"
              />
              <button
                onClick={handleManualSearch}
                className="px-6 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all"
              >
                Rechercher
              </button>
            </div>

            {geoPermission !== 'denied' && (
              <button
                onClick={() => {
                  setUseManualLocation(false);
                  requestGeolocation();
                }}
                className="mt-4 text-sm text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-2"
              >
                <span>📍</span> Utiliser ma position actuelle
              </button>
            )}
          </div>
        )}

        {/* Method Selector */}
        <div className="glass-card p-4 mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Méthode de calcul :
            </label>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(Number(e.target.value))}
              className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm"
            >
              {Object.entries(PRAYER_METHODS).map(([id, method]) => (
                <option key={id} value={id}>
                  {method.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-4xl mb-4">🕌</div>
            <p className="text-zinc-500 dark:text-zinc-400">Chargement des horaires...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="glass-card p-6 text-center mb-8 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
            <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
            <button
              onClick={requestGeolocation}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Current/Next Prayer */}
        {currentPrayer && prayerData && !loading && (
          <div className="bg-gradient-to-r from-amber-500 via-emerald-500 to-teal-500 text-white rounded-2xl p-6 mb-8 shadow-xl animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm mb-1">Prochaine prière</p>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{currentPrayer.icon}</span>
                  <div>
                    <h2 className="text-3xl font-bold">{currentPrayer.name}</h2>
                    <p className="text-amber-100">
                      {prayerData.date.gregorian.weekday.en} • {prayerData.date.readable}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{currentPrayer.timeStr}</div>
                <p className="text-amber-100 text-sm">{prayerData.meta.timezone}</p>
              </div>
            </div>
          </div>
        )}

        {/* Prayer Times Grid */}
        {prayerData && !loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
            {[
              { name: 'Fajr', time: prayerData.timings.Fajr, icon: '🌅', arabic: 'الفجر' },
              { name: 'Sunrise', time: prayerData.timings.Sunrise, icon: '🌅', arabic: 'الشروق' },
              { name: 'Dhuhr', time: prayerData.timings.Dhuhr, icon: '☀️', arabic: 'الظهر' },
              { name: 'Asr', time: prayerData.timings.Asr, icon: '🌤️', arabic: 'العصر' },
              { name: 'Maghrib', time: prayerData.timings.Maghrib, icon: '🌇', arabic: 'المغرب' },
              { name: 'Isha', time: prayerData.timings.Isha, icon: '🌙', arabic: 'العشاء' },
            ].map((prayer) => {
              const isNext = currentPrayer?.name === prayer.name;
              return (
                <div
                  key={prayer.name}
                  className={`glass-card p-5 text-center relative overflow-hidden ${isNext ? 'ring-2 ring-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : ''
                    }`}
                >
                  {isNext && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-emerald-500"></div>
                  )}
                  <div className="text-3xl mb-2">{prayer.icon}</div>
                  <div className="font-arabic text-lg text-zinc-600 dark:text-zinc-400 mb-1">
                    {prayer.arabic}
                  </div>
                  <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {prayer.name}
                  </div>
                  <div className={`text-2xl font-bold mt-2 ${isNext ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-zinc-100'
                    }`}>
                    {formatTime(prayer.time)}
                  </div>
                  {isNext && (
                    <span className="inline-block mt-2 px-2 py-0.5 bg-emerald-500 text-white text-xs rounded-full">
                      Prochaine
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Qibla Direction */}
        {location && !loading && (
          <div className="glass-card p-6 mb-8 animate-fade-in text-center" style={{ animationDelay: '350ms' }}>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
              Direction de la Qibla
            </h3>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-zinc-200 dark:border-zinc-700 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl">🕋</span>
              </div>
              {/* This is a visual representation, real compass would need device orientation API */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white text-xs px-2 py-1 rounded-full">
                Nord
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              La Qibla est à environ 118° depuis le Nord (exemple pour Paris).
              <br />
              <span className="text-xs italic">Utilisez une boussole pour plus de précision.</span>
            </p>
          </div>
        )}

        {/* Hijri Date */}
        {prayerData && !loading && (
          <div className="glass-card p-6 text-center animate-fade-in" style={{ animationDelay: '400ms' }}>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
              Date Héjirienne
            </h3>
            <div className="font-arabic text-2xl text-amber-600 dark:text-amber-400 mb-2">
              {prayerData.date.hijri.month.ar} {prayerData.date.hijri.year}
            </div>
            <p className="text-zinc-600 dark:text-zinc-400">
              {prayerData.date.hijri.date} - {prayerData.date.hijri.designation.abbreviated}
            </p>
          </div>
        )}

        {/* Notification Settings */}
        {prayerData && !loading && (
          <div className="mt-8 animate-fade-in" style={{ animationDelay: '500ms' }}>
            <NotificationSettings
              prayerTimes={[
                { name: 'Fajr', time: formatTime(prayerData.timings.Fajr) },
                { name: 'Dhuhr', time: formatTime(prayerData.timings.Dhuhr) },
                { name: 'Asr', time: formatTime(prayerData.timings.Asr) },
                { name: 'Maghrib', time: formatTime(prayerData.timings.Maghrib) },
                { name: 'Isha', time: formatTime(prayerData.timings.Isha) },
              ]}
            />
          </div>
        )}

        {/* Method Info */}
        {prayerData && !loading && (
          <div className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
            <p>Méthode de calcul : {prayerData.meta.method.name}</p>
            <p className="mt-1">Fuseau horaire : {prayerData.meta.timezone}</p>
          </div>
        )}
      </div>
    </div>
  );
}
