'use client';

import { useState, useEffect } from 'react';
import { notificationService } from '@/services/notifications';

interface NotificationSettingsProps {
    prayerTimes?: { name: string; time: string }[];
}

export default function NotificationSettings({ prayerTimes = [] }: NotificationSettingsProps) {
    const [isEnabled, setIsEnabled] = useState(false);
    const [prayerNotifications, setPrayerNotifications] = useState(true);
    const [adhkarReminders, setAdhkarReminders] = useState(true);
    const [minutesBefore, setMinutesBefore] = useState(5);
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        setIsEnabled(notificationService.isEnabled());

        // Charger les préférences
        const savedPrayerNotif = localStorage.getItem('nur-prayer-notifications');
        const savedAdhkarNotif = localStorage.getItem('nur-adhkar-reminders');
        const savedMinutes = localStorage.getItem('nur-prayer-notification-minutes');

        if (savedPrayerNotif !== null) setPrayerNotifications(savedPrayerNotif === 'true');
        if (savedAdhkarNotif !== null) setAdhkarReminders(savedAdhkarNotif === 'true');
        if (savedMinutes) setMinutesBefore(parseInt(savedMinutes, 10));
    }, []);

    const handleEnableNotifications = async () => {
        const granted = await notificationService.requestPermission();
        setIsEnabled(granted);

        if (granted && prayerTimes.length > 0) {
            notificationService.setupDailyNotifications(prayerTimes, adhkarReminders);
        }
    };

    const handlePrayerNotificationsChange = (enabled: boolean) => {
        setPrayerNotifications(enabled);
        localStorage.setItem('nur-prayer-notifications', enabled.toString());

        if (enabled && isEnabled && prayerTimes.length > 0) {
            notificationService.scheduleDailyPrayerNotifications(prayerTimes, minutesBefore);
        }
    };

    const handleAdhkarRemindersChange = (enabled: boolean) => {
        setAdhkarReminders(enabled);
        localStorage.setItem('nur-adhkar-reminders', enabled.toString());

        if (enabled && isEnabled) {
            notificationService.scheduleMorningAdhkar();
            notificationService.scheduleEveningAdhkar();
        }
    };

    const handleMinutesChange = (minutes: number) => {
        setMinutesBefore(minutes);
        localStorage.setItem('nur-prayer-notification-minutes', minutes.toString());

        if (isEnabled && prayerNotifications && prayerTimes.length > 0) {
            notificationService.scheduleDailyPrayerNotifications(prayerTimes, minutes);
        }
    };

    return (
        <div className="glass-card p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">🔔</span>
                    <div>
                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                            Notifications
                        </h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Rappels pour prières et adhkar
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                    {showSettings ? '▲' : '▼'}
                </button>
            </div>

            {/* Status */}
            {!isEnabled ? (
                <div className="space-y-4">
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                        <p className="text-sm text-amber-900 dark:text-amber-200 mb-3">
                            Activez les notifications pour recevoir des rappels pour les horaires de prière et vos adhkar quotidiens.
                        </p>
                        <button
                            onClick={handleEnableNotifications}
                            className="w-full px-4 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                            Activer les notifications
                        </button>
                    </div>
                    <p className="text-xs text-zinc-400 text-center">
                        Vous pouvez désactiver les notifications à tout moment
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Enabled indicator */}
                    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                        <span>✓</span>
                        <span>Notifications activées</span>
                    </div>

                    {/* Settings */}
                    {showSettings && (
                        <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
                            {/* Prayer notifications */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        Horaires de prière
                                    </label>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Rappel avant chaque prière
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={prayerNotifications}
                                        onChange={(e) => handlePrayerNotificationsChange(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 dark:peer-focus:ring-amber-800 rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-amber-600"></div>
                                </label>
                            </div>

                            {/* Minutes before prayer */}
                            {prayerNotifications && (
                                <div>
                                    <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100 block mb-2">
                                        Rappel (minutes avant la prière)
                                    </label>
                                    <select
                                        value={minutesBefore}
                                        onChange={(e) => handleMinutesChange(parseInt(e.target.value, 10))}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                                    >
                                        <option value="0">À l'heure exacte</option>
                                        <option value="5">5 minutes avant</option>
                                        <option value="10">10 minutes avant</option>
                                        <option value="15">15 minutes avant</option>
                                        <option value="30">30 minutes avant</option>
                                    </select>
                                </div>
                            )}

                            {/* Adhkar reminders */}
                            <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-700">
                                <div>
                                    <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        Rappels Adhkar
                                    </label>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Matin (7h) et Soir (18h)
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={adhkarReminders}
                                        onChange={(e) => handleAdhkarRemindersChange(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 dark:peer-focus:ring-emerald-800 rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-600"></div>
                                </label>
                            </div>

                            {/* Test notification */}
                            <button
                                onClick={() => {
                                    notificationService.sendNotification('Notification de test', {
                                        body: 'Les notifications fonctionnent correctement ! ✓',
                                    });
                                }}
                                className="w-full px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-sm"
                            >
                                Tester les notifications
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
