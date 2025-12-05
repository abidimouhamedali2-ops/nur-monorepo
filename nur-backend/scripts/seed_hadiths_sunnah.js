const axios = require('axios');
const { MongoClient } = require('mongodb');
const fs = require('fs').promises;

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const SUNNAH_BASE_URL = 'https://api.sunnah.com/v1';
const SOURCES = {
  sunnah: 'https://api.sunnah.com',
  license: 'CC BY-NC 4.0',
  attribution: 'Sunnah.com API'
};

// MongoDB collections
const collections = {
  hadiths: 'hadiths',
  hadith_collections: 'hadith_collections',
  hadith_books: 'hadith_books',
  import_metadata: 'import_metadata'
};

// Available collections to import
const COLLECTIONS = [
  { name: 'bukhari', arabicName: 'صحيح البخاري' },
  { name: 'muslim', arabicName: 'صحيح مسلم' },
  { name: 'abudawud', arabicName: 'سنن أبي داود' },
  { name: 'tirmidhi', arabicName: 'سنن الترمذي' },
  { name: 'nasai', arabicName: 'سنن النسائي' },
  { name: 'ibnmajah', arabicName: 'سنن ابن ماجه' }
];

class HadithSeeder {
  constructor() {
    this.client = null;
    this.db = null;
    this.stats = {
      collections: 0,
      books: 0,
      hadiths: 0,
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
    
    // Hadiths indexes
    await this.db.collection(collections.hadiths).createIndexes([
      { key: { collection: 1, book: 1, hadith_number: 1 }, unique: true },
      { key: { collection: 1 } },
      { key: { book: 1 } },
      { key: { arabicText: 'text' } },
      { key: { englishText: 'text' } },
      { key: { narrator: 'text' } }
    ]);

    // Collections indexes
    await this.db.collection(collections.hadith_collections).createIndexes([
      { key: { name: 1 }, unique: true }
    ]);

    // Books indexes
    await this.db.collection(collections.hadith_books).createIndexes([
      { key: { collection: 1, book_number: 1 }, unique: true },
      { key: { book: 1 } }
    ]);

    console.log('✅ Indexes created');
  }

  async fetchCollections() {
    console.log('📚 Fetching hadith collections...');
    try {
      const collectionsData = [];
      
      for (const collection of COLLECTIONS) {
        try {
          const response = await axios.get(`${SUNNAH_BASE_URL}/collections/${collection.name}`);
          const collectionData = response.data.collection;
          
          const formattedCollection = {
            name: collectionData.name,
            arabicName: collectionData.arabicName,
            totalHadith: collectionData.totalHadith,
            chapters: collectionData.chapters,
            source: SOURCES.sunnah,
            license: SOURCES.license,
            attribution: SOURCES.attribution,
            fetched_at: new Date()
          };

          collectionsData.push(formattedCollection);
        } catch (error) {
          console.error(`❌ Error fetching collection ${collection.name}:`, error.message);
          this.stats.errors++;
        }
      }

      if (collectionsData.length > 0) {
        await this.db.collection(collections.hadith_collections).insertMany(collectionsData, { ordered: false });
        this.stats.collections = collectionsData.length;
        console.log(`✅ Imported ${collectionsData.length} collections`);
      }

      return collectionsData;
    } catch (error) {
      console.error('❌ Error fetching collections:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async fetchBooksForCollection(collectionName) {
    console.log(`📖 Fetching books for ${collectionName}...`);
    try {
      const response = await axios.get(`${SUNNAH_BASE_URL}/collections/${collectionName}/books`);
      const books = response.data.books;
      
      const formattedBooks = books.map(book => ({
        collection: collectionName,
        book_number: book.bookNumber,
        arabicName: book.arabicName,
        englishName: book.englishName,
        hadith_start: book.hadithStart,
        hadith_end: book.hadithEnd,
        chapters: book.chapters,
        source: SOURCES.sunnah,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      if (formattedBooks.length > 0) {
        await this.db.collection(collections.hadith_books).insertMany(formattedBooks, { ordered: false });
        this.stats.books += formattedBooks.length;
        console.log(`✅ Imported ${formattedBooks.length} books for ${collectionName}`);
      }

      return formattedBooks;
    } catch (error) {
      console.error(`❌ Error fetching books for ${collectionName}:`, error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async fetchHadithsForBook(collectionName, bookNumber, limit = 50) {
    console.log(`📜 Fetching hadiths for ${collectionName}, book ${bookNumber}...`);
    
    let hadiths = [];
    let page = 1;
    let hasMore = true;

    try {
      while (hasMore) {
        const response = await axios.get(`${SUNNAH_BASE_URL}/collections/${collectionName}/books/${bookNumber}/hadiths`, {
          params: {
            limit: limit,
            page: page
          }
        });

        const batch = response.data.hadiths;
        if (batch.length === 0) {
          hasMore = false;
        } else {
          hadiths = hadiths.concat(batch);
          page++;
          
          // Rate limiting
          await new Promise(resolve => setTimeout(resolve, 200));
        }
      }

      const formattedHadiths = hadiths.map(hadith => ({
        collection: collectionName,
        book: bookNumber,
        hadith_number: hadith.hadithNumber,
        arabicText: hadith.arabicText || hadith.hadithText,
        englishText: hadith.englishText,
        narrator: hadith.narrator,
        grades: hadith.grades || [],
        references: hadith.references || [],
        chapter: hadith.chapter,
        bookName: hadith.bookName,
        chapterTitle: hadith.chapterTitle,
        urn: hadith.urn,
        source: SOURCES.sunnah,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      // Insert in batches
      const batchSize = 100;
      for (let i = 0; i < formattedHadiths.length; i += batchSize) {
        const batch = formattedHadiths.slice(i, i + batchSize);
        await this.db.collection(collections.hadiths).insertMany(batch, { ordered: false });
      }

      this.stats.hadiths += formattedHadiths.length;
      console.log(`✅ Imported ${formattedHadiths.length} hadiths for ${collectionName}, book ${bookNumber}`);
      
      return formattedHadiths;
    } catch (error) {
      console.error(`❌ Error fetching hadiths for ${collectionName}, book ${bookNumber}:`, error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async saveImportMetadata() {
    const metadata = {
      type: 'hadiths_sunnah',
      version: '1.0',
      stats: this.stats,
      sources: SOURCES,
      collections: COLLECTIONS,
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
      const existingImport = await this.db.collection(collections.import_metadata).findOne({ type: 'hadiths_sunnah' });
      if (existingImport) {
        console.log('⚠️  Hadith data already imported. Use --force to reimport.');
        return;
      }

      // Fetch collections
      await this.fetchCollections();

      // Process each collection
      for (const collection of COLLECTIONS) {
        console.log(`\n🔄 Processing collection: ${collection.name}`);
        
        // Fetch books for this collection
        const books = await this.fetchBooksForCollection(collection.name);
        
        // Fetch hadiths for each book
        for (const book of books) {
          await this.fetchHadithsForBook(collection.name, book.book_number);
          
          // Small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      await this.saveImportMetadata();

      console.log('\n🎉 Hadith import completed successfully!');
      console.log('📊 Statistics:');
      console.log(`   Collections: ${this.stats.collections}`);
      console.log(`   Books: ${this.stats.books}`);
      console.log(`   Hadiths: ${this.stats.hadiths}`);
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
    await this.db.collection(collections.hadiths).deleteMany({});
    await this.db.collection(collections.hadith_collections).deleteMany({});
    await this.db.collection(collections.hadith_books).deleteMany({});
    await this.db.collection(collections.import_metadata).deleteMany({ type: 'hadiths_sunnah' });
    
    console.log('🗑️  Existing data cleared');
    await this.disconnect();
    
    await this.run();
  }
}

// CLI interface
if (require.main === module) {
  const seeder = new HadithSeeder();
  const force = process.argv.includes('--force');
  
  if (force) {
    seeder.forceReimport().catch(console.error);
  } else {
    seeder.run().catch(console.error);
  }
}

module.exports = HadithSeeder;
