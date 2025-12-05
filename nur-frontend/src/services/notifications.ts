// Service de notifications pour les horaires de prière et rappels d'adhkar

export interface NotificationSchedule {
    id: string;
    title: string;
    body: string;
    scheduledTime: Date;
    type: 'prayer' | 'adhkar' | 'reminder';
    icon?: string;
}

class NotificationService {
    private permission: NotificationPermission = 'default';
    private isInitialized = false;

    /**
     * Demande la permission aux notifications
     */
    async requestPermission(): Promise<boolean> {
        if (!('Notification' in window)) {
            console.warn('Les notifications ne sont pas supportées par ce navigateur');
            return false;
        }

        try {
            this.permission = await Notification.requestPermission();
            this.isInitialized = this.permission === 'granted';

            // Sauvegarder la préférence
            localStorage.setItem('nur-notifications-permission', this.permission);

            return this.permission === 'granted';
        } catch (error) {
            console.error('Erreur lors de la demande de permission:', error);
            return false;
        }
    }

    /**
     * Vérifie si les notifications sont autorisées
     */
    isEnabled(): boolean {
        if (!('Notification' in window)) return false;
        return Notification.permission === 'granted';
    }

    /**
     * Envoie une notification immédiate
     */
    async sendNotification(title: string, options?: NotificationOptions): Promise<void> {
        if (!this.isEnabled()) {
            console.warn('Notifications non autorisées');
            return;
        }

        try {
            const notification = new Notification(title, {
                icon: '/icon-192.png',
                badge: '/icon-192.png',
                ...options,
            });

            // Auto-fermer après 10 secondes
            setTimeout(() => notification.close(), 10000);

            notification.onclick = () => {
                window.focus();
                notification.close();
            };
        } catch (error) {
            console.error('Erreur lors de l\'envoi de la notification:', error);
        }
    }

    /**
     * Programme une notification pour un horaire de prière
     */
    schedulePrayerNotification(
        prayerName: string,
        prayerTime: Date,
        minutesBefore: number = 5
    ): void {
        if (!this.isEnabled()) return;

        const notificationTime = new Date(prayerTime);
        notificationTime.setMinutes(notificationTime.getMinutes() - minutesBefore);

        const now = new Date();
        const timeUntilNotification = notificationTime.getTime() - now.getTime();

        if (timeUntilNotification > 0) {
            setTimeout(() => {
                this.sendNotification(`Prière ${prayerName}`, {
                    body: `Dans ${minutesBefore} minutes`,
                    icon: '/icon-192.png',
                    tag: `prayer-${prayerName}`,
                    requireInteraction: true,
                });
            }, timeUntilNotification);
        }
    }

    /**
     * Programme les notifications pour tous les horaires de prière de la journée
     */
    scheduleDailyPrayerNotifications(
        prayers: { name: string; time: string }[],
        minutesBefore: number = 5
    ): void {
        prayers.forEach((prayer) => {
            const [hours, minutes] = prayer.time.split(':').map(Number);
            const prayerTime = new Date();
            prayerTime.setHours(hours, minutes, 0, 0);

            // Si l'horaire est déjà passé aujourd'hui, programmer pour demain
            if (prayerTime < new Date()) {
                prayerTime.setDate(prayerTime.getDate() + 1);
            }

            this.schedulePrayerNotification(prayer.name, prayerTime, minutesBefore);
        });
    }

    /**
     * Envoie un rappel pour les adhkar du matin
     */
    scheduleMorningAdhkar(): void {
        if (!this.isEnabled()) return;

        const morningTime = new Date();
        morningTime.setHours(7, 0, 0, 0); // 7h00 par défaut

        const now = new Date();
        const timeUntilNotification = morningTime.getTime() - now.getTime();

        if (timeUntilNotification > 0) {
            setTimeout(() => {
                this.sendNotification('Rappel Adhkar du matin', {
                    body: 'N\'oubliez pas vos adhkar du matin 🌅',
                    icon: '/icon-192.png',
                    tag: 'adhkar-morning',
                });
            }, timeUntilNotification);
        }
    }

    /**
     * Envoie un rappel pour les adhkar du soir
     */
    scheduleEveningAdhkar(): void {
        if (!this.isEnabled()) return;

        const eveningTime = new Date();
        eveningTime.setHours(18, 0, 0, 0); // 18h00 par défaut

        const now = new Date();
        const timeUntilNotification = eveningTime.getTime() - now.getTime();

        if (timeUntilNotification > 0) {
            setTimeout(() => {
                this.sendNotification('Rappel Adhkar du soir', {
                    body: 'N\'oubliez pas vos adhkar du soir 🌙',
                    icon: '/icon-192.png',
                    tag: 'adhkar-evening',
                });
            }, timeUntilNotification);
        }
    }

    /**
     * Désactive toutes les notifications
     */
    disable(): void {
        this.isInitialized = false;
        localStorage.removeItem('nur-notifications-permission');
    }

    /**
     * Récupère les préférences de notification sauvegardées
     */
    getSavedPermission(): NotificationPermission | null {
        const saved = localStorage.getItem('nur-notifications-permission');
        return saved as NotificationPermission | null;
    }

    /**
     * Configure toutes les notifications quotidiennes
     */
    setupDailyNotifications(
        prayerTimes: { name: string; time: string }[],
        enableAdhkarReminders: boolean = true
    ): void {
        if (!this.isEnabled()) return;

        // Programmer les notifications de prière
        this.scheduleDailyPrayerNotifications(prayerTimes, 5);

        // Programmer les rappels d'adhkar si activés
        if (enableAdhkarReminders) {
            this.scheduleMorningAdhkar();
            this.scheduleEveningAdhkar();
        }

        // Réprogrammer pour le lendemain
        setTimeout(() => {
            this.setupDailyNotifications(prayerTimes, enableAdhkarReminders);
        }, 24 * 60 * 60 * 1000); // Toutes les 24 heures
    }
}

// Export d'une instance singleton
export const notificationService = new NotificationService();

// Helper functions
export function requestNotificationPermission() {
    return notificationService.requestPermission();
}

export function isNotificationEnabled() {
    return notificationService.isEnabled();
}

export function sendNotification(title: string, body: string) {
    return notificationService.sendNotification(title, { body });
}

export function setupPrayerNotifications(prayers: { name: string; time: string }[]) {
    notificationService.scheduleDailyPrayerNotifications(prayers);
}

export function setupAdhkarReminders() {
    notificationService.scheduleMorningAdhkar();
    notificationService.scheduleEveningAdhkar();
}
