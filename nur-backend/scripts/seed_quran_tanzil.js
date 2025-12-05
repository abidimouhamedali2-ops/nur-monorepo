const axios = require('axios');
const { MongoClient } = require('mongodb');
const fs = require('fs').promises;
const path = require('path');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const TANZIL_BASE_URL = 'https://api.quran.com/api/v4';
const SOURCES = {
  quran: 'https://api.quran.com/api/v4',
  license: 'CC BY-SA 4.0',
  attribution: 'Quran.com API / Tanzil Project'
};

// MongoDB collections
const collections = {
  quran_verses: 'quran_verses',
  quran_translations: 'quran_translations',
  quran_surahs: 'quran_surahs',
  quran_juz: 'quran_juz',
  import_metadata: 'import_metadata'
};

class QuranSeeder {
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

  async fetchSurahs() {
    console.log('📥 Fetching surahs...');
    try {
      const response = await axios.get(`${TANZIL_BASE_URL}/chapters`);
      const surahs = response.data.chapters;
      
      const formattedSurahs = surahs.map(surah => ({
        id: surah.id,
        name_ar: surah.name_arabic,
        name_simple: surah.name_simple,
        name_complex: surah.name_complex,
        english_name: surah.translated_name.name,
        verses_count: surah.verses_count,
        revelation_order: surah.revelation_order,
        revelation_place: surah.revelation_place,
        bismillah_pre: surah.bismillah_pre,
        pages: [surah.pages.first, surah.pages.last],
        source: SOURCES.quran,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_surahs).insertMany(formattedSurahs, { ordered: false });
      this.stats.surahs = formattedSurahs.length;
      console.log(`✅ Imported ${formattedSurahs.length} surahs`);
      
      return surahs;
    } catch (error) {
      console.error('❌ Error fetching surahs:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async fetchVersesForSurah(surah) {
    console.log(`📖 Fetching verses for Surah ${surah.id} (${surah.name_ar})...`);
    try {
      const response = await axios.get(`${TANZIL_BASE_URL}/verses/by_chapter/${surah.id}`, {
        params: {
          language: 'ar',
          text_type: 'uthmani',
          per_page: 50
        }
      });

      const verses = response.data.verses;
      const formattedVerses = verses.map(verse => ({
        surah: verse.chapter_id || verse.chapter?.id,
        ayah: verse.verse_number,
        text_ar: verse.text_uthmani || verse.text,
        text_simple: verse.text_simple || verse.text_uthmani || verse.text,
        page: verse.page_number,
        juz: verse.juz_number,
        hizb: verse.hizb_number,
        rub: verse.rub_el_hizb,
        sajdah: verse.sajda ? {
          id: verse.sajda.id,
          recommended: verse.sajda.recommended,
          obligatory: verse.sajda.obligatory
        } : null,
        verse_index: verse.verse_key || `${verse.chapter_id || verse.chapter?.id}:${verse.verse_number}`,
        verse_key: verse.verse_key || `${verse.chapter_id || verse.chapter?.id}:${verse.verse_number}`,
        source: SOURCES.quran,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      })).filter(verse => verse.surah && verse.ayah && verse.text_ar);

      // Insert in batches
      const batchSize = 100;
      for (let i = 0; i < formattedVerses.length; i += batchSize) {
        const batch = formattedVerses.slice(i, i + batchSize);
        await this.db.collection(collections.quran_verses).insertMany(batch, { ordered: false });
      }

      this.stats.verses += formattedVerses.length;
      console.log(`✅ Imported ${formattedVerses.length} verses for Surah ${surah.id}`);
      
      return formattedVerses;
    } catch (error) {
      console.error(`❌ Error fetching verses for Surah ${surah.id}:`, error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async fetchTranslationsForSurah(surah) {
    console.log(`🔄 Fetching translations for Surah ${surah.id}...`);
    
    const translations = [
      { language: 'fr', resource_id: 31 }, // French translation
      { language: 'en', resource_id: 20 }  // English translation (Sahih International)
    ];

    for (const translation of translations) {
      try {
        const response = await axios.get(`${TANZIL_BASE_URL}/verses/by_chapter/${surah.id}`, {
          params: {
            language: translation.language,
            resource_id: translation.resource_id,
            per_page: 50
          }
        });

        const verses = response.data.verses;
        const formattedTranslations = verses.map(verse => ({
          surah: verse.chapter_id,
          ayah: verse.verse_number,
          language: translation.language,
          text: verse.text,
          resource_id: translation.resource_id,
          resource_name: verse.resource_name || `Translation ${translation.language}`,
          verse_key: verse.verse_key,
          source: SOURCES.quran,
          license: SOURCES.license,
          attribution: SOURCES.attribution,
          fetched_at: new Date()
        }));

        // Insert in batches
        const batchSize = 100;
        for (let i = 0; i < formattedTranslations.length; i += batchSize) {
          const batch = formattedTranslations.slice(i, i + batchSize);
          await this.db.collection(collections.quran_translations).insertMany(batch, { ordered: false });
        }

        this.stats.translations += formattedTranslations.length;
        console.log(`✅ Imported ${formattedTranslations.length} ${translation.language} translations for Surah ${surah.id}`);
        
      } catch (error) {
        console.error(`❌ Error fetching ${translation.language} translations for Surah ${surah.id}:`, error.message);
        this.stats.errors++;
      }
    }
  }

  async fetchJuz() {
    console.log('📚 Fetching Juz information...');
    try {
      const response = await axios.get(`${TANZIL_BASE_URL}/juzs`);
      const juzs = response.data.juzs;
      
      const formattedJuz = juzs.map(juz => ({
        id: juz.id,
        verses_count: juz.verses_count,
        first_verse: juz.first_verse,
        last_verse: juz.last_verse,
        source: SOURCES.quran,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_juz).insertMany(formattedJuz, { ordered: false });
      this.stats.juz = formattedJuz.length;
      console.log(`✅ Imported ${formattedJuz.length} juz`);
      
      return juzs;
    } catch (error) {
      console.error('❌ Error fetching juz:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async saveImportMetadata() {
    const metadata = {
      type: 'quran_tanzil',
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
      const existingImport = await this.db.collection(collections.import_metadata).findOne({ type: 'quran_tanzil' });
      if (existingImport) {
        console.log('⚠️  Quran data already imported. Use --force to reimport.');
        return;
      }

      // Fetch surahs first
      const surahs = await this.fetchSurahs();
      
      // Fetch juz information
      await this.fetchJuz();

      // Process each surah
      for (const surah of surahs) {
        await this.fetchVersesForSurah(surah);
        await this.fetchTranslationsForSurah(surah);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      }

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
    await this.db.collection(collections.import_metadata).deleteMany({ type: 'quran_tanzil' });
    
    console.log('🗑️  Existing data cleared');
    await this.disconnect();
    
    await this.run();
  }
}

// CLI interface
if (require.main === module) {
  const seeder = new QuranSeeder();
  const force = process.argv.includes('--force');
  
  if (force) {
    seeder.forceReimport().catch(console.error);
  } else {
    seeder.run().catch(console.error);
  }
}

module.exports = QuranSeeder;
