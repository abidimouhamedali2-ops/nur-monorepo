const { MongoClient } = require('mongodb');
const fs = require('fs').promises;
const path = require('path');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const SOURCES = {
  quran_simple: 'Internal Dataset',
  license: 'CC BY-SA 4.0',
  attribution: 'Open Source Quran Dataset'
};

// MongoDB collections
const collections = {
  quran_verses: 'quran_verses',
  quran_translations: 'quran_translations',
  quran_surahs: 'quran_surahs',
  quran_juz: 'quran_juz',
  import_metadata: 'import_metadata'
};

// Simple Quran dataset (first few surahs for MVP)
const QURAN_DATA = {
  surahs: [
    { id: 1, name_ar: 'الفاتحة', englishName: 'Al-Fatiha', verses_count: 7, revelation_order: 5, revelation_place: 'mecca' },
    { id: 2, name_ar: 'البقرة', englishName: 'Al-Baqarah', verses_count: 286, revelation_order: 87, revelation_place: 'medina' },
    { id: 3, name_ar: 'آل عمران', englishName: 'Aal-E-Imran', verses_count: 200, revelation_order: 89, revelation_place: 'medina' },
    { id: 4, name_ar: 'النساء', englishName: 'An-Nisa', verses_count: 176, revelation_order: 92, revelation_place: 'medina' },
    { id: 5, name_ar: 'المائدة', englishName: 'Al-Ma\'idah', verses_count: 120, revelation_order: 112, revelation_place: 'medina' }
  ],
  verses: [
    // Al-Fatiha
    { surah: 1, ayah: 1, text_ar: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', juz: 1, page: 1 },
    { surah: 1, ayah: 2, text_ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', juz: 1, page: 1 },
    { surah: 1, ayah: 3, text_ar: 'الرَّحْمَنِ الرَّحِيمِ', juz: 1, page: 1 },
    { surah: 1, ayah: 4, text_ar: 'مَالِكِ يَوْمِ الدِّينِ', juz: 1, page: 1 },
    { surah: 1, ayah: 5, text_ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', juz: 1, page: 1 },
    { surah: 1, ayah: 6, text_ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', juz: 1, page: 1 },
    { surah: 1, ayah: 7, text_ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', juz: 1, page: 1 },
    
    // Al-Baqarah (first few verses for demo)
    { surah: 2, ayah: 1, text_ar: 'الم', juz: 1, page: 2 },
    { surah: 2, ayah: 2, text_ar: 'ذَلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ', juz: 1, page: 2 },
    { surah: 2, ayah: 3, text_ar: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ', juz: 1, page: 2 },
    { surah: 2, ayah: 4, text_ar: 'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ', juz: 1, page: 2 },
    { surah: 2, ayah: 5, text_ar: 'أُولَئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَئِكَ هُمُ الْمُفْلِحُونَ', juz: 1, page: 2 },
    
    // Aal-E-Imran (first few verses for demo)
    { surah: 3, ayah: 1, text_ar: 'الم', juz: 3, page: 50 },
    { surah: 3, ayah: 2, text_ar: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', juz: 3, page: 50 },
    { surah: 3, ayah: 3, text_ar: 'نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِنْجِيلَ', juz: 3, page: 50 }
  ],
  translations: [
    // French translations
    { surah: 1, ayah: 1, language: 'fr', text: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux.' },
    { surah: 1, ayah: 2, language: 'fr', text: 'Louange à Allah, Seigneur des mondes.' },
    { surah: 1, ayah: 3, language: 'fr', text: 'Le Tout Miséricordieux, le Très Miséricordieux.' },
    { surah: 1, ayah: 4, language: 'fr', text: 'Maître du Jour de la Rétribution.' },
    { surah: 1, ayah: 5, language: 'fr', text: 'C\'est Toi que nous adorons, et c\'est Toi dont nous implorons le secours.' },
    { surah: 1, ayah: 6, language: 'fr', text: 'Guide-nous dans le droit chemin.' },
    { surah: 1, ayah: 7, language: 'fr', text: 'Le chemin de ceux que Tu as comblés de bienfaits, non pas de ceux qui ont encouru Ta colère, ni des égarés.' },
    
    { surah: 2, ayah: 1, language: 'fr', text: 'Alif, Lam, Mim.' },
    { surah: 2, ayah: 2, language: 'fr', text: 'Voici le Livre, il ne saurait y avoir de doute à son sujet, c\'est un guide pour les pieux.' },
    { surah: 2, ayah: 3, language: 'fr', text: 'Qui croient à l\'invisible, accomplissent la Salat, dépensent de ce que Nous leur avons attribué.' },
    { surah: 2, ayah: 4, language: 'fr', text: 'Ceux qui croient à ce qui t\'a été révélé, et à ce qui a été révélé avant toi, et qui croient fermement à la vie future.' },
    { surah: 2, ayah: 5, language: 'fr', text: 'Ceux-là sont sur le droit chemin de leur Seigneur, et ce sont eux qui réussissent.' },
    
    { surah: 3, ayah: 1, language: 'fr', text: 'Alif, Lam, Mim.' },
    { surah: 3, ayah: 2, language: 'fr', text: 'Allah, il n\'y a de divinité que Lui, le Vivant, l\'Immuable.' },
    { surah: 3, ayah: 3, language: 'fr', text: 'Il a fait descendre sur toi le Livre avec la vérité, confirmant ce qui l\'a précédé. Et Il a fait descendre la Thora et l\'Évangile.' },
    
    // English translations
    { surah: 1, ayah: 1, language: 'en', text: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.' },
    { surah: 1, ayah: 2, language: 'en', text: 'All praise is due to Allah, Lord of the worlds.' },
    { surah: 1, ayah: 3, language: 'en', text: 'The Entirely Merciful, the Especially Merciful.' },
    { surah: 1, ayah: 4, language: 'en', text: 'Sovereign of the Day of Recompense.' },
    { surah: 1, ayah: 5, language: 'en', text: 'It is You we worship and You we ask for help.' },
    { surah: 1, ayah: 6, language: 'en', text: 'Guide us to the straight path.' },
    { surah: 1, ayah: 7, language: 'en', text: 'The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray.' },
    
    { surah: 2, ayah: 1, language: 'en', text: 'Alif, Lam, Meem.' },
    { surah: 2, ayah: 2, language: 'en', text: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.' },
    { surah: 2, ayah: 3, language: 'en', text: 'Who believe in the unseen, establish prayer, and spend out of what We have provided for them.' },
    { surah: 2, ayah: 4, language: 'en', text: 'And who believe in what has been revealed to you, and what was revealed before you, and of the Hereafter they are certain.' },
    { surah: 2, ayah: 5, language: 'en', text: 'Those are upon guidance from their Lord, and it is those who are the successful.' },
    
    { surah: 3, ayah: 1, language: 'en', text: 'Alif, Lam, Meem.' },
    { surah: 3, ayah: 2, language: 'en', text: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence.' },
    { surah: 3, ayah: 3, language: 'en', text: 'He has sent down upon you the Book in truth, confirming what was before it. And He revealed the Torah and the Gospel.' }
  ],
  juz: [
    { id: 1, verses_count: 148, first_verse: '1:1', last_verse: '2:141' },
    { id: 2, verses_count: 156, first_verse: '2:142', last_verse: '2:252' },
    { id: 3, verses_count: 89, first_verse: '2:253', last_verse: '3:92' }
  ]
};

class SimpleQuranSeeder {
  constructor() {
    this.client = null;
    this.db = null;
    this.stats = {
      verses: 0,
      translations: 0,
      surahs: 0,
      juz: 0,
      errors: 0,
      skipped: 0
    };
  }

  async connect() {
    console.log('🔌 Connecting to MongoDB...');
    this.client = new MongoClient(MONGO_URI);
    await this.client.connect();
    this.db = this.client.db();
    console.log('✅ Connected to MongoDB');
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log('🔌 Disconnected from MongoDB');
    }
  }

  async createIndexes() {
    console.log('🔧 Creating indexes...');
    
    // Quran verses indexes
    await this.db.collection(collections.quran_verses).createIndexes([
      { key: { surah: 1, ayah: 1 }, unique: true },
      { key: { juz: 1 } },
      { key: { page: 1 } },
      { key: { verse_index: 1 } },
      { key: { text_ar: 'text' } }
    ]);

    // Translations indexes
    await this.db.collection(collections.quran_translations).createIndexes([
      { key: { surah: 1, ayah: 1, language: 1 }, unique: true },
      { key: { language: 1 } },
      { key: { text: 'text' } }
    ]);

    // Surahs indexes
    await this.db.collection(collections.quran_surahs).createIndexes([
      { key: { id: 1 }, unique: true },
      { key: { revelation_order: 1 } }
    ]);

    console.log('✅ Indexes created');
  }

  async importSurahs() {
    console.log('📥 Importing surahs...');
    try {
      const formattedSurahs = QURAN_DATA.surahs.map(surah => ({
        id: surah.id,
        name_ar: surah.name_ar,
        name_simple: surah.englishName.toLowerCase().replace(/[^a-z]/g, ''),
        name_complex: surah.englishName,
        english_name: surah.englishName,
        verses_count: surah.verses_count,
        revelation_order: surah.revelation_order,
        revelation_place: surah.revelation_place,
        bismillah_pre: surah.id !== 1, // All surahs except Al-Fatiha start with Bismillah
        pages: [this.getPageForSurah(surah.id), this.getPageForSurah(surah.id) + 10], // Approximate
        source: SOURCES.quran_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_surahs).insertMany(formattedSurahs, { ordered: false });
      this.stats.surahs = formattedSurahs.length;
      console.log(`✅ Imported ${formattedSurahs.length} surahs`);
      
      return formattedSurahs;
    } catch (error) {
      console.error('❌ Error importing surahs:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async importVerses() {
    console.log('📖 Importing verses...');
    try {
      const formattedVerses = QURAN_DATA.verses.map(verse => ({
        surah: verse.surah,
        ayah: verse.ayah,
        text_ar: verse.text_ar,
        text_simple: verse.text_ar, // Same for now
        page: verse.page,
        juz: verse.juz,
        hizb: Math.ceil((verse.ayah || 1) / 20), // Approximate
        rub: Math.ceil((verse.ayah || 1) / 4), // Approximate
        sajdah: null, // No sajda data in simple dataset
        verse_index: `${verse.surah}:${verse.ayah}`,
        verse_key: `${verse.surah}:${verse.ayah}`,
        source: SOURCES.quran_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_verses).insertMany(formattedVerses, { ordered: false });
      this.stats.verses = formattedVerses.length;
      console.log(`✅ Imported ${formattedVerses.length} verses`);
      
      return formattedVerses;
    } catch (error) {
      console.error('❌ Error importing verses:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async importTranslations() {
    console.log('🔄 Importing translations...');
    try {
      const formattedTranslations = QURAN_DATA.translations.map(translation => ({
        surah: translation.surah,
        ayah: translation.ayah,
        language: translation.language,
        text: translation.text,
        resource_id: translation.language === 'fr' ? 31 : 20,
        resource_name: translation.language === 'fr' ? 'French Translation' : 'Sahih International',
        verse_key: `${translation.surah}:${translation.ayah}`,
        source: SOURCES.quran_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_translations).insertMany(formattedTranslations, { ordered: false });
      this.stats.translations = formattedTranslations.length;
      console.log(`✅ Imported ${formattedTranslations.length} translations`);
      
      return formattedTranslations;
    } catch (error) {
      console.error('❌ Error importing translations:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async importJuz() {
    console.log('📚 Importing Juz information...');
    try {
      const formattedJuz = QURAN_DATA.juz.map(juz => ({
        id: juz.id,
        verses_count: juz.verses_count,
        first_verse: juz.first_verse,
        last_verse: juz.last_verse,
        source: SOURCES.quran_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_juz).insertMany(formattedJuz, { ordered: false });
      this.stats.juz = formattedJuz.length;
      console.log(`✅ Imported ${formattedJuz.length} juz`);
      
      return formattedJuz;
    } catch (error) {
      console.error('❌ Error importing juz:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  getPageForSurah(surahId) {
    // Approximate page numbers for first few surahs
    const pages = {
      1: 1, 2: 2, 3: 50, 4: 77, 5: 106
    };
    return pages[surahId] || 1;
  }

  async saveImportMetadata() {
    const metadata = {
      type: 'quran_simple',
      version: '1.0',
      stats: this.stats,
      sources: SOURCES,
      imported_at: new Date(),
      total_processing_time: Date.now() - this.startTime
    };

    await this.db.collection(collections.import_metadata).insertOne(metadata);
    console.log('📊 Import metadata saved');
  }

  async run() {
    this.startTime = Date.now();
    
    try {
      await this.connect();
      await this.createIndexes();

      // Check if already imported
      const existingImport = await this.db.collection(collections.import_metadata).findOne({ type: 'quran_simple' });
      if (existingImport) {
        console.log('⚠️  Quran data already imported. Use --force to reimport.');
        return;
      }

      // Import all data
      await this.importSurahs();
      await this.importVerses();
      await this.importTranslations();
      await this.importJuz();

      await this.saveImportMetadata();

      console.log('\n🎉 Quran import completed successfully!');
      console.log('📊 Statistics:');
      console.log(`   Surahs: ${this.stats.surahs}`);
      console.log(`   Verses: ${this.stats.verses}`);
      console.log(`   Translations: ${this.stats.translations}`);
      console.log(`   Juz: ${this.stats.juz}`);
      console.log(`   Errors: ${this.stats.errors}`);
      console.log(`   Processing time: ${Date.now() - this.startTime}ms`);

    } catch (error) {
      console.error('❌ Import failed:', error.message);
      this.stats.errors++;
      throw error;
    } finally {
      await this.disconnect();
    }
  }

  async forceReimport() {
    console.log('🔄 Force reimport requested...');
    await this.connect();
    
    // Clear existing data
    await this.db.collection(collections.quran_verses).deleteMany({});
    await this.db.collection(collections.quran_translations).deleteMany({});
    await this.db.collection(collections.quran_surahs).deleteMany({});
    await this.db.collection(collections.quran_juz).deleteMany({});
    await this.db.collection(collections.import_metadata).deleteMany({ type: 'quran_simple' });
    
    console.log('🗑️  Existing data cleared');
    await this.disconnect();
    
    await this.run();
  }
}

// CLI interface
if (require.main === module) {
  const seeder = new SimpleQuranSeeder();
  const force = process.argv.includes('--force');
  
  if (force) {
    seeder.forceReimport().catch(console.error);
  } else {
    seeder.run().catch(console.error);
  }
}

module.exports = SimpleQuranSeeder;
