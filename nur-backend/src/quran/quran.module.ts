import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuranController } from './quran.controller';
import { QuranService } from './quran.service';
import { QuranSurah } from './schemas/quran-surah.schema';
import { QuranVerse } from './schemas/quran-verse.schema';
import { QuranTranslation } from './schemas/quran-translation.schema';
import { QuranSurahSchema } from './schemas/quran-surah.schema';
import { QuranVerseSchema } from './schemas/quran-verse.schema';
import { QuranTranslationSchema } from './schemas/quran-translation.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: QuranSurah.name, schema: QuranSurahSchema },
      { name: QuranVerse.name, schema: QuranVerseSchema },
      { name: QuranTranslation.name, schema: QuranTranslationSchema }
    ])
  ],
  controllers: [QuranController],
  providers: [QuranService],
  exports: [QuranService],
})
export class QuranModule {}
