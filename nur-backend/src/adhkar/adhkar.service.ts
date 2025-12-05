import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dhikr } from './schemas/dhikr.schema';

@Injectable()
export class AdhkarService {
  constructor(@InjectModel(Dhikr.name) private dhikrModel: Model<Dhikr>) {}

  async getAllAdhkar(category?: string) {
    const query = category ? { category } : {};
    return this.dhikrModel.find(query).limit(100).exec();
  }

  async getCategories() {
    const categories = await this.dhikrModel.distinct('category').exec();
    return categories.map(cat => ({
      name: cat,
      count: this.dhikrModel.countDocuments({ category: cat }).exec()
    }));
  }

  async getAdhkarByCategory(category: string) {
    return this.dhikrModel.find({ category }).exec();
  }

  async getDhikrById(id: number) {
    return this.dhikrModel.findOne({ id }).exec();
  }

  async seedAdhkar() {
    // Seed data from quran.com/ar adhkar collections
    const adhkar = [
      {
        id: 1,
        category: 'Morning',
        subcategory: 'Morning Remembrance',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        translation: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux',
        transliteration: 'Bismillah ir-Rahman ir-Rahim',
        count: 1,
        source: 'Quran 1:1',
        benefit: 'Réciter cette formule avant toute action bénie'
      },
      {
        id: 2,
        category: 'Morning',
        subcategory: 'Morning Remembrance',
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        translation: 'Louange à Allah, Seigneur des mondes',
        transliteration: 'Alhamdulillahi Rabbil \'alamin',
        count: 1,
        source: 'Quran 1:2',
        benefit: 'Exprime la reconnaissance envers Allah'
      },
      {
        id: 3,
        category: 'Morning',
        subcategory: 'Morning Remembrance',
        arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        translation: 'Gloire à Allah et Louange à Lui',
        transliteration: 'Subhan Allah wa bihamdihi',
        count: 100,
        source: 'Hadith Bukhari',
        benefit: 'Efface les péchés et augmente les bonnes actions'
      },
      {
        id: 4,
        category: 'Evening',
        subcategory: 'Evening Remembrance',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        translation: 'Je cherche refuge auprès des paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé',
        transliteration: 'A\'udhu bi kalimatillahit-tammati min sharri ma khalaq',
        count: 3,
        source: 'Hadith Muslim',
        benefit: 'Protection contre tout mal'
      },
      {
        id: 5,
        category: 'Prayer',
        subcategory: 'After Prayer',
        arabic: 'أَسْتَغْفِرُ اللَّهَ',
        translation: 'Je demande pardon à Allah',
        transliteration: 'Astaghfirullah',
        count: 3,
        source: 'Hadith Bukhari',
        benefit: 'Purification des péchés'
      }
    ];

    await this.dhikrModel.deleteMany({});
    return this.dhikrModel.insertMany(adhkar);
  }
}
