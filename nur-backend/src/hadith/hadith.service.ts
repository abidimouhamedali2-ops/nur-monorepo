import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Hadith } from './schemas/hadith.schema';
import { 
  HadithListResponseDto, 
  HadithCollectionsResponseDto, 
  HadithBooksResponseDto,
  HadithDetailResponseDto 
} from './dto/hadith.dto';

@Injectable()
export class HadithService {
  constructor(@InjectModel(Hadith.name) private hadithModel: Model<Hadith>) {}

  async getHadiths(
    collection?: string, 
    book?: number, 
    page: number = 1, 
    limit: number = 20
  ): Promise<HadithListResponseDto> {
    const query: any = {};
    if (collection) query.hadithCollection = collection;
    if (book) query.book = book;

    const skip = (page - 1) * limit;
    const hadiths = await this.hadithModel
      .find(query)
      .sort({ hadithCollection: 1, book: 1, hadith_number: 1 })
      .skip(skip)
      .limit(limit)
      .exec();

    const total = await this.hadithModel.countDocuments(query).exec();

    return {
      hadiths: hadiths.map(hadith => ({
        collection: hadith.hadithCollection,
        book: hadith.book,
        hadith_number: hadith.hadith_number,
        arabicText: hadith.arabicText,
        englishText: hadith.englishText,
        narrator: hadith.narrator,
        chapter: hadith.chapter,
        bookName: hadith.bookName,
        grades: hadith.grades || [],
        references: hadith.references || []
      })),
      total,
      page,
      limit
    };
  }

  async getCollections(): Promise<HadithCollectionsResponseDto> {
    // Get collections from hadiths collection
    const collections = await this.hadithModel.aggregate([
      { $group: { _id: '$hadithCollection', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]).exec();

    return {
      collections: collections.map(col => ({
        name: col._id,
        arabicName: this.getArabicCollectionName(col._id),
        totalHadith: col.count,
        chapters: [] // Could be populated later
      })),
      total: collections.length
    };
  }

  async getBooks(collection: string): Promise<HadithBooksResponseDto> {
    const books = await this.hadithModel.aggregate([
      { $match: { hadithCollection: collection } },
      { $group: { 
          _id: '$book', 
          bookName: { $first: '$bookName' },
          arabicName: { $first: '$chapter' },
          count: { $sum: 1 },
          minHadith: { $min: '$hadith_number' },
          maxHadith: { $max: '$hadith_number' }
        }
      },
      { $sort: { _id: 1 } }
    ]).exec();

    return {
      books: books.map(book => ({
        collection,
        book_number: book._id,
        arabicName: book.arabicName || `Book ${book._id}`,
        englishName: book.bookName || `Book ${book._id}`,
        hadith_start: book.minHadith,
        hadith_end: book.maxHadith,
        chapters: []
      })),
      collection,
      total: books.length
    };
  }

  async getHadithById(collection: string, book: number, hadith_number: number): Promise<HadithDetailResponseDto> {
    const hadith = await this.hadithModel.findOne({ hadithCollection: collection, book, hadith_number }).exec();
    if (!hadith) {
      throw new NotFoundException(`Hadith ${collection}:${book}:${hadith_number} not found`);
    }

    const collections = await this.getCollections();
    const books = await this.getBooks(collection);
    
    const collectionInfo = collections.collections.find(c => c.name === collection);
    const bookInfo = books.books.find(b => b.book_number === book);

    return {
      hadith: {
        collection: hadith.hadithCollection,
        book: hadith.book,
        hadith_number: hadith.hadith_number,
        arabicText: hadith.arabicText,
        englishText: hadith.englishText,
        narrator: hadith.narrator,
        chapter: hadith.chapter,
        bookName: hadith.bookName,
        grades: hadith.grades || [],
        references: hadith.references || []
      },
      collection: collectionInfo || {
        name: collection,
        arabicName: this.getArabicCollectionName(collection),
        totalHadith: 0,
        chapters: []
      },
      book: bookInfo || {
        collection,
        book_number: book,
        arabicName: `Book ${book}`,
        englishName: `Book ${book}`,
        hadith_start: hadith.hadith_number,
        hadith_end: hadith.hadith_number,
        chapters: []
      }
    };
  }

  async searchHadiths(
    query: string, 
    language: 'ar' | 'en' = 'ar',
    collection?: string,
    page: number = 1,
    limit: number = 10
  ): Promise<HadithListResponseDto> {
    const searchField = language === 'ar' ? 'arabicText' : 'englishText';
    const queryObj: any = {
      [searchField]: { $regex: query, $options: 'i' }
    };
    if (collection) queryObj.hadithCollection = collection;

    const skip = (page - 1) * limit;
    const hadiths = await this.hadithModel
      .find(queryObj)
      .sort({ hadithCollection: 1, book: 1, hadith_number: 1 })
      .skip(skip)
      .limit(limit)
      .exec();

    const total = await this.hadithModel.countDocuments(queryObj).exec();

    return {
      hadiths: hadiths.map(hadith => ({
        collection: hadith.hadithCollection,
        book: hadith.book,
        hadith_number: hadith.hadith_number,
        arabicText: hadith.arabicText,
        englishText: hadith.englishText,
        narrator: hadith.narrator,
        chapter: hadith.chapter,
        bookName: hadith.bookName,
        grades: hadith.grades || [],
        references: hadith.references || []
      })),
      total,
      page,
      limit
    };
  }

  private getArabicCollectionName(collection: string): string {
    const names: { [key: string]: string } = {
      'bukhari': 'صحيح البخاري',
      'muslim': 'صحيح مسلم',
      'abudawud': 'سنن أبي داود',
      'tirmidhi': 'سنن الترمذي',
      'nasai': 'سنن النسائي',
      'ibnmajah': 'سنن ابن ماجه'
    };
    return names[collection] || collection;
  }

  async seedHadiths() {
    // This method is kept for backward compatibility
    // The actual seeding should be done via the scripts
    console.log('Seeding should be done via scripts/seed_hadiths_simple.js');
    return { message: 'Use seed scripts instead' };
  }
}
