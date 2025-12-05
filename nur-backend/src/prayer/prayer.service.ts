import { Injectable } from '@nestjs/common';
import { PrayerTimesQuery } from './prayer.controller';

export interface PrayerTimes {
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

@Injectable()
export class PrayerService {
  getTimes(query: PrayerTimesQuery): PrayerTimes {
    const lat = parseFloat(query.lat);
    const lon = parseFloat(query.lon);
    const method = query.method || 'ISNA';

    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];

    const baseMinutes = now.getHours() * 60 + now.getMinutes();

    const times = {
      fajr: this.formatTime(baseMinutes - 120),
      dhuhr: this.formatTime(baseMinutes + 5),
      asr: this.formatTime(baseMinutes + 90),
      maghrib: this.formatTime(baseMinutes + 120),
      isha: this.formatTime(baseMinutes + 150),
    };

    return {
      ...times,
      date: dateStr,
      location: {
        latitude: lat,
        longitude: lon,
        method,
      },
    };
  }

  private formatTime(minutes: number): string {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }
}
