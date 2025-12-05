const { exec } = require('child_process');
const { MongoClient } = require('mongodb');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const ELASTIC_URL = 'localhost:9200';

// MongoDB collections
const collections = {
  quran_verses: 'quran_verses',
  quran_translations: 'quran_translations',
  hadiths: 'hadiths'
};

// Elasticsearch indices
const indices = {
  quran_ar: 'quran_ar',
  quran_translations: 'quran_translations',
  hadiths: 'hadiths'
};

class CurlElasticsearchSetup {
  constructor() {
    this.mongoClient = null;
    this.mongoDb = null;
    this.stats = {
      quran_ar: 0,
      quran_translations: 0,
      hadiths: 0,
      errors: 0
    };
  }

  async connect() {
    console.log('🔌 Connecting to MongoDB...');
    this.mongoClient = new MongoClient(MONGO_URI);
    await this.mongoClient.connect();
    this.mongoDb = this.mongoClient.db();
    console.log('✅ Connected to MongoDB');
  }

  async disconnect() {
    if (this.mongoClient) {
      await this.mongoClient.close();
      console.log('🔌 Disconnected from MongoDB');
    }
  }

  async execCurl(command) {
    return new Promise((resolve, reject) => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          reject(error);
        } else {
          resolve(stdout);
        }
      });
    });
  }

  async createIndices() {
    console.log('🔧 Creating Elasticsearch indices...');

    // Delete existing indices
    for (const index of Object.values(indices)) {
      try {
        await this.execCurl(`curl -X DELETE "http://${ELASTIC_URL}/${index}"`);
        console.log(`🗑️  Deleted existing index: ${index}`);
      } catch (error) {
        // Ignore if index doesn't exist
      }
    }

    // Create Quran Arabic index
    try {
      const quranArMapping = {
        mappings: {
          properties: {
            surah: { type: 'integer' },
            ayah: { type: 'integer' },
            text_ar: { type: 'text' },
            text_simple: { type: 'text' },
            page: { type: 'integer' },
            juz: { type: 'integer' },
            verse_key: { type: 'keyword' }
          }
        }
      };

      await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.quran_ar}" -H 'Content-Type: application/json' -d '${JSON.stringify(quranArMapping)}'`);
      console.log(`✅ Created index: ${indices.quran_ar}`);
    } catch (error) {
      console.error(`❌ Error creating index ${indices.quran_ar}:`, error.message);
      this.stats.errors++;
    }

    // Create Quran Translations index
    try {
      const quranTranslationsMapping = {
        mappings: {
          properties: {
            surah: { type: 'integer' },
            ayah: { type: 'integer' },
            language: { type: 'keyword' },
            text: { type: 'text' },
            resource_name: { type: 'text' },
            verse_key: { type: 'keyword' }
          }
        }
      };

      await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.quran_translations}" -H 'Content-Type: application/json' -d '${JSON.stringify(quranTranslationsMapping)}'`);
      console.log(`✅ Created index: ${indices.quran_translations}`);
    } catch (error) {
      console.error(`❌ Error creating index ${indices.quran_translations}:`, error.message);
      this.stats.errors++;
    }

    // Create Hadiths index
    try {
      const hadithsMapping = {
        mappings: {
          properties: {
            collection: { type: 'keyword' },
            book: { type: 'integer' },
            hadith_number: { type: 'integer' },
            arabicText: { type: 'text' },
            englishText: { type: 'text' },
            narrator: { type: 'text' },
            chapter: { type: 'text' },
            bookName: { type: 'text' }
          }
        }
      };

      await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.hadiths}" -H 'Content-Type: application/json' -d '${JSON.stringify(hadithsMapping)}'`);
      console.log(`✅ Created index: ${indices.hadiths}`);
    } catch (error) {
      console.error(`❌ Error creating index ${indices.hadiths}:`, error.message);
      this.stats.errors++;
    }
  }

  async indexQuranArabic() {
    console.log('📖 Indexing Quran Arabic verses...');
    
    try {
      const verses = await this.mongoDb.collection(collections.quran_verses).find({}).toArray();
      
      for (const verse of verses) {
        const doc = {
          surah: verse.surah,
          ayah: verse.ayah,
          text_ar: verse.text_ar,
          text_simple: verse.text_simple,
          page: verse.page,
          juz: verse.juz,
          verse_key: verse.verse_key
        };

        try {
          await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.quran_ar}/_doc/${verse.surah}:${verse.ayah}" -H 'Content-Type: application/json' -d '${JSON.stringify(doc)}'`);
        } catch (error) {
          console.error(`❌ Error indexing verse ${verse.surah}:${verse.ayah}:`, error.message);
          this.stats.errors++;
        }
      }

      this.stats.quran_ar = verses.length;
      console.log(`✅ Indexed ${verses.length} Quran Arabic verses`);
    } catch (error) {
      console.error('❌ Error indexing Quran Arabic:', error.message);
      this.stats.errors++;
    }
  }

  async indexQuranTranslations() {
    console.log('🔄 Indexing Quran translations...');
    
    try {
      const translations = await this.mongoDb.collection(collections.quran_translations).find({}).toArray();
      
      for (const translation of translations) {
        const doc = {
          surah: translation.surah,
          ayah: translation.ayah,
          language: translation.language,
          text: translation.text,
          resource_name: translation.resource_name,
          verse_key: translation.verse_key
        };

        try {
          await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.quran_translations}/_doc/${translation.surah}:${translation.ayah}:${translation.language}" -H 'Content-Type: application/json' -d '${JSON.stringify(doc)}'`);
        } catch (error) {
          console.error(`❌ Error indexing translation ${translation.surah}:${translation.ayah}:${translation.language}:`, error.message);
          this.stats.errors++;
        }
      }

      this.stats.quran_translations = translations.length;
      console.log(`✅ Indexed ${translations.length} Quran translations`);
    } catch (error) {
      console.error('❌ Error indexing Quran translations:', error.message);
      this.stats.errors++;
    }
  }

  async indexHadiths() {
    console.log('📚 Indexing Hadiths...');
    
    try {
      const hadiths = await this.mongoDb.collection(collections.hadiths).find({}).toArray();
      
      for (const hadith of hadiths) {
        const doc = {
          collection: hadith.collection,
          book: hadith.book,
          hadith_number: hadith.hadith_number,
          arabicText: hadith.arabicText,
          englishText: hadith.englishText,
          narrator: hadith.narrator,
          chapter: hadith.chapter,
          bookName: hadith.bookName
        };

        try {
          await this.execCurl(`curl -X PUT "http://${ELASTIC_URL}/${indices.hadiths}/_doc/${hadith.collection}:${hadith.book}:${hadith.hadith_number}" -H 'Content-Type: application/json' -d '${JSON.stringify(doc)}'`);
        } catch (error) {
          console.error(`❌ Error indexing hadith ${hadith.collection}:${hadith.book}:${hadith.hadith_number}:`, error.message);
          this.stats.errors++;
        }
      }

      this.stats.hadiths = hadiths.length;
      console.log(`✅ Indexed ${hadiths.length} Hadiths`);
    } catch (error) {
      console.error('❌ Error indexing Hadiths:', error.message);
      this.stats.errors++;
    }
  }

  async testSearch() {
    console.log('\n🔍 Testing search functionality...');
    
    try {
      // Test Arabic search
      const arabicResult = await this.execCurl(`curl -X GET "http://${ELASTIC_URL}/${indices.quran_ar}/_search" -H 'Content-Type: application/json' -d '{"query":{"match":{"text_ar":"الرحمن"}},"size":3}'`);
      const arabicData = JSON.parse(arabicResult);
      console.log(`✅ Arabic search: ${arabicData.hits.total.value} results found`);

      // Test English search
      const englishResult = await this.execCurl(`curl -X GET "http://${ELASTIC_URL}/${indices.quran_translations}/_search" -H 'Content-Type: application/json' -d '{"query":{"match":{"text":"mercy"}},"size":3}'`);
      const englishData = JSON.parse(englishResult);
      console.log(`✅ English search: ${englishData.hits.total.value} results found`);

      // Test Hadith search
      const hadithResult = await this.execCurl(`curl -X GET "http://${ELASTIC_URL}/${indices.hadiths}/_search" -H 'Content-Type: application/json' -d '{"query":{"multi_match":{"query":"prayer","fields":["arabicText^2","englishText","narrator"]}},"size":3}'`);
      const hadithData = JSON.parse(hadithResult);
      console.log(`✅ Hadith search: ${hadithData.hits.total.value} results found`);

    } catch (error) {
      console.error('❌ Error testing search:', error.message);
      this.stats.errors++;
    }
  }

  async run() {
    this.startTime = Date.now();
    
    try {
      await this.connect();
      await this.createIndices();
      
      // Index all data
      await this.indexQuranArabic();
      await this.indexQuranTranslations();
      await this.indexHadiths();

      console.log('\n🎉 Elasticsearch setup completed successfully!');
      console.log('📊 Statistics:');
      console.log(`   Quran Arabic: ${this.stats.quran_ar}`);
      console.log(`   Quran Translations: ${this.stats.quran_translations}`);
      console.log(`   Hadiths: ${this.stats.hadiths}`);
      console.log(`   Errors: ${this.stats.errors}`);
      console.log(`   Processing time: ${Date.now() - this.startTime}ms`);

      // Test search functionality
      await this.testSearch();

    } catch (error) {
      console.error('❌ Elasticsearch setup failed:', error.message);
      throw error;
    } finally {
      await this.disconnect();
    }
  }
}

// CLI interface
if (require.main === module) {
  const setup = new CurlElasticsearchSetup();
  setup.run().catch(console.error);
}

module.exports = CurlElasticsearchSetup;
