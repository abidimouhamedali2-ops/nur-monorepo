const { Client } = require('@elastic/elasticsearch');
const { MongoClient } = require('mongodb');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const ELASTIC_URL = process.env.ELASTIC_URL || 'http://localhost:9200';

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

class ElasticsearchSetup {
  constructor() {
    this.mongoClient = null;
    this.mongoDb = null;
    this.esClient = null;
    this.stats = {
      quran_ar: 0,
      quran_translations: 0,
      hadiths: 0,
      errors: 0
    };
  }

  async connect() {
    console.log('🔌 Connecting to MongoDB and Elasticsearch...');
    
    this.mongoClient = new MongoClient(MONGO_URI);
    await this.mongoClient.connect();
    this.mongoDb = this.mongoClient.db();
    
    this.esClient = new Client({ node: ELASTIC_URL });
    await this.esClient.ping();
    
    console.log('✅ Connected to MongoDB and Elasticsearch');
  }

  async disconnect() {
    if (this.mongoClient) {
      await this.mongoClient.close();
      console.log('🔌 Disconnected from MongoDB');
    }
    if (this.esClient) {
      await this.esClient.close();
      console.log('🔌 Disconnected from Elasticsearch');
    }
  }

  async createIndices() {
    console.log('🔧 Creating Elasticsearch indices...');

    // Quran Arabic index
    const quranArMapping = {
      mappings: {
        properties: {
          surah: { type: 'integer' },
          ayah: { type: 'integer' },
          text_ar: {
            type: 'text',
            analyzer: 'arabic_analyzer',
            fields: {
              keyword: { type: 'keyword' },
              exact: { type: 'text', analyzer: 'keyword' }
            }
          },
          text_simple: {
            type: 'text',
            analyzer: 'arabic_analyzer'
          },
          page: { type: 'integer' },
          juz: { type: 'integer' },
          hizb: { type: 'integer' },
          verse_key: { type: 'keyword' },
          verse_index: { type: 'keyword' },
          sajdah: { type: 'boolean' }
        }
      },
      settings: {
        analysis: {
          analyzer: {
            arabic_analyzer: {
              type: 'custom',
              tokenizer: 'keyword',
              filter: [
                'lowercase',
                'arabic_normalization',
                'arabic_stemmer'
              ]
            }
          },
          filter: {
            arabic_normalization: {
              type: 'arabic_normalization'
            },
            arabic_stemmer: {
              type: 'stemmer',
              language: 'arabic'
            }
          }
        }
      }
    };

    // Quran Translations index
    const quranTranslationsMapping = {
      mappings: {
        properties: {
          surah: { type: 'integer' },
          ayah: { type: 'integer' },
          language: { type: 'keyword' },
          text: {
            type: 'text',
            analyzer: 'standard',
            fields: {
              keyword: { type: 'keyword' }
            }
          },
          resource_name: { type: 'text' },
          verse_key: { type: 'keyword' }
        }
      }
    };

    // Hadiths index
    const hadithsMapping = {
      mappings: {
        properties: {
          collection: { type: 'keyword' },
          book: { type: 'integer' },
          hadith_number: { type: 'integer' },
          arabicText: {
            type: 'text',
            analyzer: 'arabic_analyzer',
            fields: {
              keyword: { type: 'keyword' }
            }
          },
          englishText: {
            type: 'text',
            analyzer: 'standard',
            fields: {
              keyword: { type: 'keyword' }
            }
          },
          narrator: {
            type: 'text',
            analyzer: 'standard'
          },
          chapter: { type: 'text' },
          bookName: { type: 'text' },
          grades: {
            type: 'nested',
            properties: {
              name: { type: 'text' },
              grade: { type: 'text' }
            }
          }
        }
      },
      settings: {
        analysis: {
          analyzer: {
            arabic_analyzer: {
              type: 'custom',
              tokenizer: 'standard',
              filter: [
                'lowercase',
                'arabic_normalization',
                'arabic_stemmer',
                'stop'
              ]
            }
          },
          filter: {
            arabic_normalization: {
              type: 'arabic_normalization'
            },
            arabic_stemmer: {
              type: 'stemmer',
              language: 'arabic'
            }
          }
        }
      }
    };

    // Delete existing indices if they exist
    for (const index of Object.values(indices)) {
      try {
        await this.esClient.indices.delete({ index });
        console.log(`🗑️  Deleted existing index: ${index}`);
      } catch (error) {
        if (error.meta.statusCode !== 404) {
          console.warn(`⚠️  Warning deleting index ${index}:`, error.message);
        }
      }
    }

    // Create new indices
    await this.esClient.indices.create({
      index: indices.quran_ar,
      ...quranArMapping
    });
    console.log(`✅ Created index: ${indices.quran_ar}`);

    await this.esClient.indices.create({
      index: indices.quran_translations,
      ...quranTranslationsMapping
    });
    console.log(`✅ Created index: ${indices.quran_translations}`);

    await this.esClient.indices.create({
      index: indices.hadiths,
      ...hadithsMapping
    });
    console.log(`✅ Created index: ${indices.hadiths}`);
  }

  async indexQuranArabic() {
    console.log('📖 Indexing Quran Arabic verses...');
    
    try {
      const verses = await this.mongoDb.collection(collections.quran_verses).find({}).toArray();
      
      const body = verses.flatMap(verse => [
        { index: { _index: indices.quran_ar, _id: `${verse.surah}:${verse.ayah}` } },
        {
          surah: verse.surah,
          ayah: verse.ayah,
          text_ar: verse.text_ar,
          text_simple: verse.text_simple,
          page: verse.page,
          juz: verse.juz,
          hizb: verse.hizb,
          verse_key: verse.verse_key,
          verse_index: verse.verse_index,
          sajdah: !!verse.sajdah
        }
      ]);

      if (body.length > 0) {
        const response = await this.esClient.bulk({ body });
        
        if (response.body.errors) {
          console.error('❌ Errors during Quran Arabic indexing:');
          response.body.items.forEach((item, i) => {
            if (item.index && item.index.error) {
              console.error(`   Error in item ${i}:`, item.index.error);
              this.stats.errors++;
            }
          });
        } else {
          this.stats.quran_ar = verses.length;
          console.log(`✅ Indexed ${verses.length} Quran Arabic verses`);
        }
      }
    } catch (error) {
      console.error('❌ Error indexing Quran Arabic:', error.message);
      this.stats.errors++;
    }
  }

  async indexQuranTranslations() {
    console.log('🔄 Indexing Quran translations...');
    
    try {
      const translations = await this.mongoDb.collection(collections.quran_translations).find({}).toArray();
      
      const body = translations.flatMap(translation => [
        { index: { _index: indices.quran_translations, _id: `${translation.surah}:${translation.ayah}:${translation.language}` } },
        {
          surah: translation.surah,
          ayah: translation.ayah,
          language: translation.language,
          text: translation.text,
          resource_name: translation.resource_name,
          verse_key: translation.verse_key
        }
      ]);

      if (body.length > 0) {
        const response = await this.esClient.bulk({ body });
        
        if (response.body.errors) {
          console.error('❌ Errors during Quran translations indexing:');
          response.body.items.forEach((item, i) => {
            if (item.index && item.index.error) {
              console.error(`   Error in item ${i}:`, item.index.error);
              this.stats.errors++;
            }
          });
        } else {
          this.stats.quran_translations = translations.length;
          console.log(`✅ Indexed ${translations.length} Quran translations`);
        }
      }
    } catch (error) {
      console.error('❌ Error indexing Quran translations:', error.message);
      this.stats.errors++;
    }
  }

  async indexHadiths() {
    console.log('📚 Indexing Hadiths...');
    
    try {
      const hadiths = await this.mongoDb.collection(collections.hadiths).find({}).toArray();
      
      const body = hadiths.flatMap(hadith => [
        { index: { _index: indices.hadiths, _id: `${hadith.collection}:${hadith.book}:${hadith.hadith_number}` } },
        {
          collection: hadith.collection,
          book: hadith.book,
          hadith_number: hadith.hadith_number,
          arabicText: hadith.arabicText,
          englishText: hadith.englishText,
          narrator: hadith.narrator,
          chapter: hadith.chapter,
          bookName: hadith.bookName,
          grades: hadith.grades || []
        }
      ]);

      if (body.length > 0) {
        const response = await this.esClient.bulk({ body });
        
        if (response.body.errors) {
          console.error('❌ Errors during Hadiths indexing:');
          response.body.items.forEach((item, i) => {
            if (item.index && item.index.error) {
              console.error(`   Error in item ${i}:`, item.index.error);
              this.stats.errors++;
            }
          });
        } else {
          this.stats.hadiths = hadiths.length;
          console.log(`✅ Indexed ${hadiths.length} Hadiths`);
        }
      }
    } catch (error) {
      console.error('❌ Error indexing Hadiths:', error.message);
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

  async testSearch() {
    console.log('\n🔍 Testing search functionality...');
    
    try {
      // Test Arabic search
      const arabicResult = await this.esClient.search({
        index: indices.quran_ar,
        body: {
          query: {
            match: {
              text_ar: 'الرحمن'
            }
          },
          size: 3
        }
      });
      
      console.log(`✅ Arabic search: ${arabicResult.body.hits.total.value} results found`);

      // Test English search
      const englishResult = await this.esClient.search({
        index: indices.quran_translations,
        body: {
          query: {
            match: {
              text: 'mercy'
            }
          },
          size: 3
        }
      });
      
      console.log(`✅ English search: ${englishResult.body.hits.total.value} results found`);

      // Test Hadith search
      const hadithResult = await this.esClient.search({
        index: indices.hadiths,
        body: {
          query: {
            multi_match: {
              query: 'prayer',
              fields: ['arabicText^2', 'englishText', 'narrator']
            }
          },
          size: 3
        }
      });
      
      console.log(`✅ Hadith search: ${hadithResult.body.hits.total.value} results found`);

    } catch (error) {
      console.error('❌ Error testing search:', error.message);
      this.stats.errors++;
    }
  }
}

// CLI interface
if (require.main === module) {
  const setup = new ElasticsearchSetup();
  setup.run().catch(console.error);
}

module.exports = ElasticsearchSetup;
