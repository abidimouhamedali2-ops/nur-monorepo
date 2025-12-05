import { Controller, Get, Param, Query } from '@nestjs/common';
import { QuranService } from './quran.service';

@Controller('quran')
export class QuranController {
  constructor(private readonly quranService: QuranService) {}

  @Get('surahs')
  async getSurahs() {
    return this.quranService.getSurahs();
  }

  @Get('surah/:id')
  async getSurah(@Param('id') id: string) {
    return this.quranService.getSurahById(Number(id));
  }

  @Get('ayah/:surah/:ayah')
  async getAyah(@Param('surah') surah: string, @Param('ayah') ayah: string) {
    return this.quranService.getAyah(Number(surah), Number(ayah));
  }

  @Get('juz/:juz')
  async getVersesByJuz(@Param('juz') juz: string) {
    return this.quranService.getVersesByJuz(Number(juz));
  }

  @Get('page/:page')
  async getVersesByPage(@Param('page') page: string) {
    return this.quranService.getVersesByPage(Number(page));
  }

  @Get('search')
  async searchVerses(
    @Query('q') query: string,
    @Query('lang') language: 'ar' | 'en' | 'fr' = 'ar',
    @Query('limit') limit: number = 10
  ) {
    return this.quranService.searchVerses(query, language, limit);
  }
}
