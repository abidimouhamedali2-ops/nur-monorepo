import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QuranModule } from './quran/quran.module';
import { AiModule } from './ai/ai.module';
import { PrayerModule } from './prayer/prayer.module';
import { HadithModule } from './hadith/hadith.module';
import { AdhkarModule } from './adhkar/adhkar.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nur'),
    QuranModule,
    AiModule,
    PrayerModule,
    HadithModule,
    AdhkarModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}