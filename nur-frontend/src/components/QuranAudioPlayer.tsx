'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { RECITERS, getAyahAudioUrl, getSurahAudioUrls, getDefaultReciter, type Reciter } from '@/config/audio';

interface QuranAudioPlayerProps {
    surahNumber: number;
    ayahNumber: number;
    numberOfAyahs: number;
    onAyahComplete?: () => void;
    autoPlay?: boolean;
}

export default function QuranAudioPlayer({
    surahNumber,
    ayahNumber,
    numberOfAyahs,
    onAyahComplete,
    autoPlay = false
}: QuranAudioPlayerProps) {
    const [selectedReciter, setSelectedReciter] = useState<Reciter>(getDefaultReciter());
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const [showReciterMenu, setShowReciterMenu] = useState(false);
    const [continuousMode, setContinuousMode] = useState(true); // Activé par défaut
    const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
    const [audioError, setAudioError] = useState(false);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const nextAudioRef = useRef<HTMLAudioElement | null>(null);
    const continuousModeRef = useRef(continuousMode);
    const onAyahCompleteRef = useRef(onAyahComplete);

    // Garder les refs à jour
    useEffect(() => {
        continuousModeRef.current = continuousMode;
    }, [continuousMode]);

    useEffect(() => {
        onAyahCompleteRef.current = onAyahComplete;
    }, [onAyahComplete]);

    // Générer l'URL audio
    const audioUrl = getAyahAudioUrl(selectedReciter.id, surahNumber, ayahNumber);
    const nextAudioUrl = ayahNumber < numberOfAyahs
        ? getAyahAudioUrl(selectedReciter.id, surahNumber, ayahNumber + 1)
        : null;

    // Initialiser l'audio une seule fois
    useEffect(() => {
        const audio = new Audio();
        audio.preload = 'auto'; // Important pour le chargement rapide
        audio.volume = volume;
        audioRef.current = audio;

        // Précharger le lecteur suivant
        const nextAudio = new Audio();
        nextAudio.preload = 'auto';
        nextAudio.volume = volume;
        nextAudioRef.current = nextAudio;

        const handleLoadStart = () => {
            setIsLoading(true);
            setAudioError(false);
        };
        const handleCanPlay = () => setIsLoading(false);
        const handlePlaying = () => {
            setIsPlaying(true);
            setAudioError(false);

            // Précharger le suivant dès que le courant commence
            if (nextAudioRef.current && nextAudioUrl) {
                nextAudioRef.current.src = nextAudioUrl;
                nextAudioRef.current.load();
            }
        };
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => {
            setIsPlaying(false);
            // Utiliser la ref pour avoir la valeur actuelle
            if (continuousModeRef.current && onAyahCompleteRef.current) {
                onAyahCompleteRef.current();
            }
        };
        const handleError = () => {
            setIsLoading(false);
            setIsPlaying(false);
            setAudioError(true);
        };

        audio.addEventListener('loadstart', handleLoadStart);
        audio.addEventListener('canplay', handleCanPlay);
        audio.addEventListener('playing', handlePlaying);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('loadstart', handleLoadStart);
            audio.removeEventListener('canplay', handleCanPlay);
            audio.removeEventListener('playing', handlePlaying);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('error', handleError);
            audio.pause();
            audio.src = '';
            if (nextAudioRef.current) {
                nextAudioRef.current.src = '';
            }
        };
    }, []);

    // Mettre à jour le volume
    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volume;
        if (nextAudioRef.current) nextAudioRef.current.volume = volume;
    }, [volume]);

    // Mettre à jour la source audio quand le verset ou le récitateur change
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || surahNumber <= 0 || ayahNumber <= 0) return;

        const wasPlaying = !audio.paused;

        // Arrêter l'audio en cours
        audio.pause();

        // Changer la source
        audio.src = audioUrl;
        audio.load();

        if (autoPlay || wasPlaying) {
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Auto-play was prevented
                });
            }
        }

        // Mettre à jour l'URL du prochain pour le préchargement
        if (nextAudioRef.current && nextAudioUrl) {
            // On ne charge pas tout de suite, on attend que le courant joue
            // Mais on peut définir le src si on veut être agressif
        }

    }, [audioUrl, nextAudioUrl, autoPlay, surahNumber, ayahNumber]);

    const togglePlay = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            audio.play().catch(() => { });
        } else {
            audio.pause();
        }
    }, []);

    const handleVolumeChange = useCallback((newVolume: number) => {
        setVolume(newVolume);
    }, []);

    const handleReciterChange = useCallback((reciter: Reciter) => {
        setSelectedReciter(reciter);
        setShowReciterMenu(false);
        localStorage.setItem('nur-preferred-reciter', reciter.id);
    }, []);

    // Télécharger l'audio du verset actuel
    const downloadCurrentAyah = useCallback(async () => {
        try {
            setDownloadProgress(0);
            const response = await fetch(audioUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Surah_${surahNumber}_Ayah_${ayahNumber}_${selectedReciter.name.replace(/\s+/g, '_')}.mp3`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            setDownloadProgress(100);
            setTimeout(() => setDownloadProgress(null), 2000);
        } catch (error) {
            setDownloadProgress(null);
        }
    }, [audioUrl, surahNumber, ayahNumber, selectedReciter.name]);

    // Télécharger toute la sourate
    const downloadFullSurah = useCallback(async () => {
        if (!confirm(`Télécharger la sourate complète (${numberOfAyahs} versets) ?`)) {
            return;
        }

        try {
            setDownloadProgress(0);
            const urls = getSurahAudioUrls(selectedReciter.id, surahNumber, numberOfAyahs);

            for (let i = 0; i < urls.length; i++) {
                const response = await fetch(urls[i]);
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `Surah_${surahNumber}_Ayah_${i + 1}_${selectedReciter.name.replace(/\s+/g, '_')}.mp3`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
                setDownloadProgress(Math.round(((i + 1) / urls.length) * 100));
                await new Promise(resolve => setTimeout(resolve, 300));
            }

            setTimeout(() => setDownloadProgress(null), 2000);
        } catch (error) {
            setDownloadProgress(null);
        }
    }, [selectedReciter.id, surahNumber, numberOfAyahs, selectedReciter.name]);

    // Toggle mode lecture continue
    const toggleContinuousMode = useCallback(() => {
        setContinuousMode(prev => {
            const newValue = !prev;
            localStorage.setItem('nur-continuous-mode', newValue.toString());
            return newValue;
        });
    }, []);

    // Charger les préférences au montage
    useEffect(() => {
        const savedReciter = localStorage.getItem('nur-preferred-reciter');
        if (savedReciter) {
            const reciter = RECITERS.find(r => r.id === savedReciter);
            if (reciter) setSelectedReciter(reciter);
        }

        const savedMode = localStorage.getItem('nur-continuous-mode');
        if (savedMode !== null) {
            setContinuousMode(savedMode === 'true');
        }
    }, []);

    return (
        <div className="glass-card p-4 space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🎧</span>
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            Récitation Audio
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Verset {ayahNumber} / {numberOfAyahs}
                        </p>
                    </div>
                </div>

                <button
                    onClick={downloadCurrentAyah}
                    disabled={downloadProgress !== null}
                    className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
                    title="Télécharger ce verset"
                >
                    {downloadProgress !== null ? '⬇️' : '💾'}
                </button>
            </div>

            {/* Erreur audio */}
            {audioError && (
                <div className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                    Erreur de chargement. Essayez un autre récitateur.
                </div>
            )}

            {/* Récitateur sélectionné */}
            <div className="relative">
                <button
                    onClick={() => setShowReciterMenu(!showReciterMenu)}
                    className="w-full px-3 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-left flex items-center justify-between hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                    <div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {selectedReciter.name}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {selectedReciter.arabicName} • {selectedReciter.style}
                        </p>
                    </div>
                    <span className="text-zinc-400">▼</span>
                </button>

                {showReciterMenu && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-zinc-800 rounded-lg shadow-xl border border-zinc-200 dark:border-zinc-700 max-h-64 overflow-y-auto z-50">
                        {RECITERS.map((reciter) => (
                            <button
                                key={reciter.id}
                                onClick={() => handleReciterChange(reciter)}
                                className={`w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${selectedReciter.id === reciter.id
                                    ? 'bg-amber-50 dark:bg-amber-900/20 border-l-2 border-amber-500'
                                    : ''
                                    }`}
                            >
                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                    {reciter.name}
                                </p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {reciter.arabicName}
                                </p>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Options */}
            <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-600 dark:text-zinc-400">Lecture continue</span>
                    <button
                        onClick={toggleContinuousMode}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${continuousMode ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${continuousMode ? 'translate-x-6' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </div>
                <button
                    onClick={downloadFullSurah}
                    disabled={downloadProgress !== null}
                    className="text-xs px-3 py-1 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50"
                >
                    📥 Sourate
                </button>
            </div>

            {/* Progression téléchargement */}
            {downloadProgress !== null && (
                <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                    <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${downloadProgress}%` }}
                    />
                </div>
            )}

            {/* Contrôles de lecture */}
            <div className="flex items-center gap-3">
                <button
                    onClick={togglePlay}
                    disabled={isLoading}
                    className="w-12 h-12 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : isPlaying ? (
                        <span className="text-xl">⏸</span>
                    ) : (
                        <span className="text-xl ml-1">▶</span>
                    )}
                </button>

                <div className="flex-1 flex items-center gap-2">
                    <span className="text-sm">🔊</span>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={volume}
                        onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                        className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <span className="text-xs text-zinc-500 min-w-[2.5rem]">
                        {Math.round(volume * 100)}%
                    </span>
                </div>
            </div>

            {/* Info */}
            <p className="text-xs text-zinc-400 text-center">
                {continuousMode ? '🔄 Lecture continue activée' : 'Source : EveryAyah.com'}
            </p>
        </div>
    );
}
