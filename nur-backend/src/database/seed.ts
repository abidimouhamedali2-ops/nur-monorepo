import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

export interface QuranVerse {
  id: number;
  surah: number;
  ayah: number;
  text: string;
}

export interface QuranSurah {
  id: number;
  name: string;
  englishName: string;
  verses: QuranVerse[];
}

@Injectable()
export class SeedService {
  constructor(@InjectModel('QuranSurah') private readonly quranModel: Model<QuranSurah>) {}

  async seedQuran() {
    const surahs: QuranSurah[] = [
      {
        id: 1,
        name: 'الفاتحة',
        englishName: 'Al-Fatiha',
        verses: [
          { id: 1, surah: 1, ayah: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
          { id: 2, surah: 1, ayah: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
          { id: 3, surah: 1, ayah: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
          { id: 4, surah: 1, ayah: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
          { id: 5, surah: 1, ayah: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
          { id: 6, surah: 1, ayah: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
          { id: 7, surah: 1, ayah: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' },
        ],
      },
      {
        id: 2,
        name: 'البقرة',
        englishName: 'Al-Baqarah',
        verses: [
          { id: 8, surah: 2, ayah: 1, text: 'الم' },
          { id: 9, surah: 2, ayah: 2, text: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ' },
          { id: 10, surah: 2, ayah: 3, text: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ' },
        ],
      },
    ];

    await this.quranModel.deleteMany({});
    await this.quranModel.insertMany(surahs);
    console.log('✅ Quran seed inserted');
  }
}
