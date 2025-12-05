import { Controller, Get, Query } from '@nestjs/common';
import { PrayerService } from './prayer.service';

export interface PrayerTimesQuery {
  lat: string;
  lon: string;
  method?: string;
}

@Controller('prayer')
export class PrayerController {
  constructor(private readonly prayerService: PrayerService) {}

  @Get('times')
  getTimes(@Query() query: PrayerTimesQuery) {
    return this.prayerService.getTimes(query);
  }
}
