const { MongoClient } = require('mongodb');

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const SOURCES = {
  hadiths_simple: 'Internal Dataset',
  license: 'CC BY-NC 4.0',
  attribution: 'Open Source Hadith Dataset'
};

// MongoDB collections
const collections = {
  hadiths: 'hadiths',
  hadith_collections: 'hadith_collections',
  hadith_books: 'hadith_books',
  import_metadata: 'import_metadata'
};

// Simple hadith dataset for MVP
const HADITH_DATA = {
  collections: [
    { name: 'bukhari', arabicName: 'صحيح البخاري', totalHadith: 7000 },
    { name: 'muslim', arabicName: 'صحيح مسلم', totalHadith: 5600 },
    { name: 'abudawud', arabicName: 'سنن أبي داود', totalHadith: 4500 }
  ],
  books: [
    { collection: 'bukhari', book_number: 1, arabicName: 'كتاب الإيمان', englishName: 'Book of Faith', hadith_start: 1, hadith_end: 50 },
    { collection: 'bukhari', book_number: 2, arabicName: 'كتاب العلم', englishName: 'Book of Knowledge', hadith_start: 51, hadith_end: 100 },
    { collection: 'muslim', book_number: 1, arabicName: 'كتاب الإيمان', englishName: 'Book of Faith', hadith_start: 1, hadith_end: 30 },
    { collection: 'muslim', book_number: 2, arabicName: 'كتاب الطهارة', englishName: 'Book of Purification', hadith_start: 31, hadith_end: 60 }
  ],
  hadiths: [
    {
      collection: 'bukhari',
      book: 1,
      hadith_number: 1,
      arabicText: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
      englishText: 'Actions are judged by intentions',
      narrator: 'عمر بن الخطاب',
      chapter: 'باب: إنما الأعمال بالنيات',
      bookName: 'Book of Faith',
      grades: [{ name: 'Sahih al-Bukhari', grade: 'Sahih' }]
    },
    {
      collection: 'bukhari',
      book: 1,
      hadith_number: 2,
      arabicText: 'مَنْ سَبَّقَ إِلَى شَيْءٍ كَانَ أَحَقَّ بِهِ',
      englishText: 'Whoever precedes something has more right to it',
      narrator: 'أبو هريرة',
      chapter: 'باب: من سبق إلى شيء كان أحق به',
      bookName: 'Book of Faith',
      grades: [{ name: 'Sahih al-Bukhari', grade: 'Sahih' }]
    },
    {
      collection: 'bukhari',
      book: 2,
      hadith_number: 51,
      arabicText: 'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ',
      englishText: 'Whoever Allah wants good for, He makes him knowledgeable in religion',
      narrator: 'معاوية بن أبي سفيان',
      chapter: 'باب: من يرد الله به خيرا يفقهه في الدين',
      bookName: 'Book of Knowledge',
      grades: [{ name: 'Sahih al-Bukhari', grade: 'Sahih' }]
    },
    {
      collection: 'muslim',
      book: 1,
      hadith_number: 1,
      arabicText: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
      englishText: 'Actions are judged by intentions',
      narrator: 'عمر بن الخطاب',
      chapter: 'باب: إنما الأعمال بالنيات',
      bookName: 'Book of Faith',
      grades: [{ name: 'Sahih Muslim', grade: 'Sahih' }]
    },
    {
      collection: 'muslim',
      book: 2,
      hadith_number: 31,
      arabicText: 'الطَّهُورُ شَطْرُ الإِيمَانِ',
      englishText: 'Purity is half of faith',
      narrator: 'أبو مالك الأشعري',
      chapter: 'باب: الطهور شطر الإيمان',
      bookName: 'Book of Purification',
      grades: [{ name: 'Sahih Muslim', grade: 'Sahih' }]
    },
    {
      collection: 'abudawud',
      book: 1,
      hadith_number: 1,
      arabicText: 'الطَّهُورُ شَطْرُ الإِيمَانِ',
      englishText: 'Purity is half of faith',
      narrator: 'أبو مالك الأشعري',
      chapter: 'باب: الطهور',
      bookName: 'Book of Purification',
      grades: [{ name: 'Sunan Abi Dawud', grade: 'Hasan' }]
    }
  ]
};

class SimpleHadithSeeder {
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
    
    try {
      // Hadiths indexes
      await this.db.collection(collections.hadiths).createIndex({ collection: 1, book: 1, hadith_number: 1 }, { unique: true });
      await this.db.collection(collections.hadiths).createIndex({ collection: 1 });
      await this.db.collection(collections.hadiths).createIndex({ book: 1 });
      await this.db.collection(collections.hadiths).createIndex({ arabicText: 'text', englishText: 'text' });
      await this.db.collection(collections.hadiths).createIndex({ narrator: 'text' });

      // Collections indexes
      await this.db.collection(collections.hadith_collections).createIndex({ name: 1 }, { unique: true });

      // Books indexes
      await this.db.collection(collections.hadith_books).createIndex({ collection: 1, book_number: 1 }, { unique: true });

      console.log('✅ Indexes created');
    } catch (error) {
      console.warn('⚠️  Warning creating indexes:', error.message);
      // Continue even if indexes exist
    }
  }

  async importCollections() {
    console.log('📚 Importing hadith collections...');
    try {
      const formattedCollections = HADITH_DATA.collections.map(collection => ({
        name: collection.name,
        arabicName: collection.arabicName,
        totalHadith: collection.totalHadith,
        chapters: [], // Empty for now
        source: SOURCES.hadiths_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.hadith_collections).insertMany(formattedCollections, { ordered: false });
      this.stats.collections = formattedCollections.length;
      console.log(`✅ Imported ${formattedCollections.length} collections`);
      
      return formattedCollections;
    } catch (error) {
      console.error('❌ Error importing collections:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async importBooks() {
    console.log('📖 Importing hadith books...');
    try {
      const formattedBooks = HADITH_DATA.books.map(book => ({
        collection: book.collection,
        book_number: book.book_number,
        arabicName: book.arabicName,
        englishName: book.englishName,
        hadith_start: book.hadith_start,
        hadith_end: book.hadith_end,
        chapters: [], // Empty for now
        source: SOURCES.hadiths_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.hadith_books).insertMany(formattedBooks, { ordered: false });
      this.stats.books = formattedBooks.length;
      console.log(`✅ Imported ${formattedBooks.length} books`);
      
      return formattedBooks;
    } catch (error) {
      console.error('❌ Error importing books:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async importHadiths() {
    console.log('📜 Importing hadiths...');
    try {
      const formattedHadiths = HADITH_DATA.hadiths.map(hadith => ({
        collection: hadith.collection,
        book: hadith.book,
        hadith_number: hadith.hadith_number,
        arabicText: hadith.arabicText,
        englishText: hadith.englishText,
        narrator: hadith.narrator,
        grades: hadith.grades || [],
        references: [], // Empty for now
        chapter: hadith.chapter,
        bookName: hadith.bookName,
        chapterTitle: hadith.chapter,
        source: SOURCES.hadiths_simple,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.hadiths).insertMany(formattedHadiths, { ordered: false });
      this.stats.hadiths = formattedHadiths.length;
      console.log(`✅ Imported ${formattedHadiths.length} hadiths`);
      
      return formattedHadiths;
    } catch (error) {
      console.error('❌ Error importing hadiths:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async saveImportMetadata() {
    const metadata = {
      type: 'hadiths_simple',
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
      const existingImport = await this.db.collection(collections.import_metadata).findOne({ type: 'hadiths_simple' });
      if (existingImport) {
        console.log('⚠️  Hadith data already imported. Use --force to reimport.');
        return;
      }

      // Import all data
      await this.importCollections();
      await this.importBooks();
      await this.importHadiths();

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
    await this.db.collection(collections.import_metadata).deleteMany({ type: 'hadiths_simple' });
    
    console.log('🗑️  Existing data cleared');
    await this.disconnect();
    
    await this.run();
  }
}

// CLI interface
if (require.main === module) {
  const seeder = new SimpleHadithSeeder();
  const force = process.argv.includes('--force');
  
  if (force) {
    seeder.forceReimport().catch(console.error);
  } else {
    seeder.run().catch(console.error);
  }
}

module.exports = SimpleHadithSeeder;
