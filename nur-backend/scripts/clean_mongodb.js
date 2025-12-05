const { MongoClient } = require('mongodb');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';

// MongoDB collections
const collections = {
  quran_verses: 'quran_verses',
  quran_translations: 'quran_translations',
  quran_surahs: 'quran_surahs',
  quran_juz: 'quran_juz',
  quran_audio: 'quran_audio',
  quran_reciters: 'quran_reciters',
  hadiths: 'hadiths',
  hadith_collections: 'hadith_collections',
  hadith_books: 'hadith_books',
  import_metadata: 'import_metadata'
};

class MongoDBCleaner {
  constructor() {
    this.client = null;
    this.db = null;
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

  async cleanAll() {
    console.log('🗑️  Cleaning all collections...');
    
    for (const collectionName of Object.values(collections)) {
      try {
        const result = await this.db.collection(collectionName).deleteMany({});
        console.log(`✅ Deleted ${result.deletedCount} documents from ${collectionName}`);
      } catch (error) {
        console.error(`❌ Error cleaning ${collectionName}:`, error.message);
      }
    }
    
    console.log('🗑️  All collections cleaned');
  }

  async dropDatabase() {
    console.log('💣 Dropping entire database...');
    
    try {
      await this.db.dropDatabase();
      console.log('✅ Database dropped successfully');
    } catch (error) {
      console.error('❌ Error dropping database:', error.message);
    }
  }

  async run() {
    try {
      await this.connect();
      await this.dropDatabase();
    } catch (error) {
      console.error('❌ Cleaning failed:', error.message);
      throw error;
    } finally {
      await this.disconnect();
    }
  }
}

// CLI interface
if (require.main === module) {
  const cleaner = new MongoDBCleaner();
  cleaner.run().catch(console.error);
}

module.exports = MongoDBCleaner;
