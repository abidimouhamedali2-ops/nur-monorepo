import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { QuranService } from '../quran/quran.service';
import { HadithService } from '../hadith/hadith.service';
import { AdhkarService } from '../adhkar/adhkar.service';

async function seedAll() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const quranService = app.get(QuranService);
  const hadithService = app.get(HadithService);
  const adhkarService = app.get(AdhkarService);

  console.log('Seeding Quran data...');
  await quranService.seedQuran();
  console.log('Quran data seeded successfully!');

  console.log('Seeding Hadith data...');
  await hadithService.seedHadiths();
  console.log('Hadith data seeded successfully!');

  console.log('Seeding Adhkar data...');
  await adhkarService.seedAdhkar();
  console.log('Adhkar data seeded successfully!');

  await app.close();
  process.exit(0);
}

seedAll().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
