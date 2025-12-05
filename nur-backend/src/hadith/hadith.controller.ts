import { Controller, Get, Query, Param } from '@nestjs/common';
import { HadithService } from './hadith.service';

@Controller('hadiths')
export class HadithController {
  constructor(private readonly hadithService: HadithService) {}

  @Get()
  async getHadiths(
    @Query('collection') collection?: string,
    @Query('book') book?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string
  ) {
    const pageNum = page ? parseInt(page) : 1;
    const limitNum = limit ? parseInt(limit) : 20;
    const bookNum = book ? parseInt(book) : undefined;
    
    return this.hadithService.getHadiths(collection, bookNum, pageNum, limitNum);
  }

  @Get('collections')
  async getCollections() {
    return this.hadithService.getCollections();
  }

  @Get('books/:collection')
  async getBooks(@Param('collection') collection: string) {
    return this.hadithService.getBooks(collection);
  }

  @Get(':collection/:book/:hadith_number')
  async getHadithById(
    @Param('collection') collection: string,
    @Param('book') book: string,
    @Param('hadith_number') hadith_number: string
  ) {
    return this.hadithService.getHadithById(collection, parseInt(book), parseInt(hadith_number));
  }

  @Get('search')
  async searchHadiths(
    @Query('q') query: string,
    @Query('lang') language: 'ar' | 'en' = 'ar',
    @Query('collection') collection?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string
  ) {
    const pageNum = page ? parseInt(page) : 1;
    const limitNum = limit ? parseInt(limit) : 10;
    
    return this.hadithService.searchHadiths(query, language, collection, pageNum, limitNum);
  }
}
