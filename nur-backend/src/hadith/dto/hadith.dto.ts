export class HadithDto {
  collection: string;
  book: number;
  hadith_number: number;
  arabicText: string;
  englishText: string;
  narrator: string;
  chapter: string;
  bookName: string;
  grades: Array<{
    name: string;
    grade: string;
  }>;
  references: Array<any>;
}

export class HadithCollectionDto {
  name: string;
  arabicName: string;
  totalHadith: number;
  chapters: any[];
}

export class HadithBookDto {
  collection: string;
  book_number: number;
  arabicName: string;
  englishName: string;
  hadith_start: number;
  hadith_end: number;
  chapters: any[];
}

export class HadithListResponseDto {
  hadiths: HadithDto[];
  total: number;
  page: number;
  limit: number;
}

export class HadithCollectionsResponseDto {
  collections: HadithCollectionDto[];
  total: number;
}

export class HadithBooksResponseDto {
  books: HadithBookDto[];
  collection: string;
  total: number;
}

export class HadithDetailResponseDto {
  hadith: HadithDto;
  collection: HadithCollectionDto;
  book: HadithBookDto;
}
