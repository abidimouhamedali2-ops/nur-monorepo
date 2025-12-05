import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { QuranVerse } from './schemas/quran-verse.schema';
import { QuranSurah } from './schemas/quran-surah.schema';
import { QuranTranslation } from './schemas/quran-translation.schema';
import { 
  QuranSurahListResponseDto, 
  QuranSurahDetailResponseDto, 
  QuranAyahResponseDto 
} from './dto/quran-surah.dto';

@Injectable()
export class QuranService {
  constructor(
    @InjectModel(QuranSurah.name) private surahModel: Model<QuranSurah>,
    @InjectModel(QuranVerse.name) private verseModel: Model<QuranVerse>,
    @InjectModel(QuranTranslation.name) private translationModel: Model<QuranTranslation>
  ) {}

  async getSurahs(): Promise<QuranSurahListResponseDto> {
    const surahs = await this.surahModel.find().sort({ id: 1 }).exec();
    return {
      surahs: surahs.map(surah => ({
        id: surah.id,
        name_ar: surah.name_ar,
        name_simple: surah.name_simple,
        name_complex: surah.name_complex,
        english_name: surah.english_name,
        verses_count: surah.verses_count,
        revelation_order: surah.revelation_order,
        revelation_place: surah.revelation_place,
        bismillah_pre: surah.bismillah_pre,
        pages: surah.pages
      })),
      total: surahs.length
    };
  }

  async getSurahById(id: number): Promise<QuranSurahDetailResponseDto> {
    const surah = await this.surahModel.findOne({ id }).exec();
    if (!surah) {
      throw new NotFoundException(`Surah with ID ${id} not found`);
    }

    const verses = await this.verseModel.find({ surah: id }).sort({ ayah: 1 }).exec();
    const translations = await this.translationModel.find({ surah: id }).sort({ ayah: 1, language: 1 }).exec();

    // Group translations by verse
    const translationsByVerse: { [key: string]: any[] } = {};
    translations.forEach(translation => {
      const key = `${translation.ayah}`;
      if (!translationsByVerse[key]) {
        translationsByVerse[key] = [];
      }
      translationsByVerse[key].push({
        surah: translation.surah,
        ayah: translation.ayah,
        language: translation.language,
        text: translation.text,
        resource_name: translation.resource_name,
        verse_key: translation.verse_key
      });
    });

    const versesWithTranslations = verses.map(verse => ({
      surah: verse.surah,
      ayah: verse.ayah,
      text_ar: verse.text_ar,
      text_simple: verse.text_simple,
      page: verse.page,
      juz: verse.juz,
      hizb: verse.hizb,
      rub: verse.rub,
      sajdah: verse.sajdah,
      verse_key: verse.verse_key,
      verse_index: verse.verse_index
    }));

    return {
      surah: {
        id: surah.id,
        name_ar: surah.name_ar,
        name_simple: surah.name_simple,
        name_complex: surah.name_complex,
        english_name: surah.english_name,
        verses_count: surah.verses_count,
        revelation_order: surah.revelation_order,
        revelation_place: surah.revelation_place,
        bismillah_pre: surah.bismillah_pre,
        pages: surah.pages
      },
      verses: versesWithTranslations,
      translations: translations.map(t => ({
        surah: t.surah,
        ayah: t.ayah,
        language: t.language,
        text: t.text,
        resource_name: t.resource_name,
        verse_key: t.verse_key
      }))
    };
  }

  async getAyah(surah: number, ayah: number): Promise<QuranAyahResponseDto> {
    const verse = await this.verseModel.findOne({ surah, ayah }).exec();
    if (!verse) {
      throw new NotFoundException(`Verse ${surah}:${ayah} not found`);
    }

    const translations = await this.translationModel.find({ surah, ayah }).sort({ language: 1 }).exec();

    return {
      verse: {
        surah: verse.surah,
        ayah: verse.ayah,
        text_ar: verse.text_ar,
        text_simple: verse.text_simple,
        page: verse.page,
        juz: verse.juz,
        hizb: verse.hizb,
        rub: verse.rub,
        sajdah: verse.sajdah,
        verse_key: verse.verse_key,
        verse_index: verse.verse_index
      },
      translations: translations.map(t => ({
        surah: t.surah,
        ayah: t.ayah,
        language: t.language,
        text: t.text,
        resource_name: t.resource_name,
        verse_key: t.verse_key
      }))
    };
  }

  async getVersesByJuz(juz: number) {
    const verses = await this.verseModel.find({ juz }).sort({ surah: 1, ayah: 1 }).exec();
    return verses;
  }

  async getVersesByPage(page: number) {
    const verses = await this.verseModel.find({ page }).sort({ ayah: 1 }).exec();
    return verses;
  }

  async searchVerses(query: string, language: 'ar' | 'en' | 'fr' = 'ar', limit: number = 10) {
    const searchField = language === 'ar' ? 'text_ar' : 'text';
    
    let results;
    if (language === 'ar') {
      results = await this.verseModel
        .find({
          [searchField]: { $regex: query, $options: 'i' }
        })
        .limit(limit)
        .exec();
    } else {
      results = await this.translationModel
        .find({
          [searchField]: { $regex: query, $options: 'i' }
        })
        .limit(limit)
        .exec();
    }

    return results;
  }

  async seedQuran() {
    // This method is kept for backward compatibility
    // The actual seeding should be done via the scripts
    console.log('Seeding should be done via scripts/seed_quran_simple.js');
    return { message: 'Use seed scripts instead' };
  }
}
