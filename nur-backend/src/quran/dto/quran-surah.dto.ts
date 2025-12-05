export class QuranSurahDto {
  id: number;
  name_ar: string;
  name_simple: string;
  name_complex: string;
  english_name: string;
  verses_count: number;
  revelation_order: number;
  revelation_place: string;
  bismillah_pre: boolean;
  pages: [number, number];
}

export class QuranSurahListResponseDto {
  surahs: QuranSurahDto[];
  total: number;
}

export class QuranVerseDto {
  surah: number;
  ayah: number;
  text_ar: string;
  text_simple: string;
  page: number;
  juz: number;
  hizb: number;
  rub: number;
  sajdah?: {
    id: number;
    recommended: boolean;
    obligatory: boolean;
  };
  verse_key: string;
  verse_index: string;
}

export class QuranTranslationDto {
  surah: number;
  ayah: number;
  language: string;
  text: string;
  resource_name: string;
  verse_key: string;
}

export class QuranSurahDetailResponseDto {
  surah: QuranSurahDto;
  verses: QuranVerseDto[];
  translations: QuranTranslationDto[];
  audio_urls?: {
    reciter_id: string;
    reciter_name: string;
    audio_url: string;
  }[];
}

export class QuranAyahResponseDto {
  verse: QuranVerseDto;
  translations: QuranTranslationDto[];
  audio_urls?: {
    reciter_id: string;
    reciter_name: string;
    audio_url: string;
  }[];
}
