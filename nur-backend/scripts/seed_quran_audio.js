const axios = require('axios');
const { MongoClient } = require('mongodb');
const fs = require('fs').promises;

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nur';
const ALQURAN_CLOUD_BASE_URL = 'https://api.alquran.cloud/v1';
const SOURCES = {
  alquran_cloud: 'https://alquran.cloud',
  license: 'CC BY-NC 4.0',
  attribution: 'AlQuran Cloud API'
};

// MongoDB collections
const collections = {
  quran_audio: 'quran_audio',
  quran_reciters: 'quran_reciters',
  import_metadata: 'import_metadata'
};

// Popular reciters with their audio files
const RECITERS = [
  { 
    id: 'ar.alafasy', 
    name: 'Mishari Rashid Alafasy', 
    arabicName: 'مشاري راشد العفاسي',
    style: 'murattal',
    quality: '128kbps'
  },
  { 
    id: 'ar.abdulbasit', 
    name: 'Abdul Basit Abdul Samad', 
    arabicName: 'عبد الباسط عبد الصمد',
    style: 'murattal',
    quality: '128kbps'
  },
  { 
    id: 'ar.sudais', 
    name: 'Abdur-Rahman As-Sudais', 
    arabicName: 'عبد الرحمن السديس',
    style: 'murattal',
    quality: '128kbps'
  },
  { 
    id: 'ar.hudhaify', 
    name: 'Abdullah Al-Hudhaify', 
    arabicName: 'عبدالله الحذيفي',
    style: 'murattal',
    quality: '128kbps'
  }
];

class QuranAudioSeeder {
  constructor() {
    this.client = null;
    this.db = null;
    this.stats = {
      reciters: 0,
      audio_files: 0,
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
    
    // Audio files indexes
    await this.db.collection(collections.quran_audio).createIndexes([
      { key: { reciter_id: 1, surah: 1, ayah: 1 }, unique: true },
      { key: { reciter_id: 1 },
      { key: { surah: 1 },
      { key: { ayah: 1 }
    ]);

    // Reciters indexes
    await this.db.collection(collections.quran_reciters).createIndexes([
      { key: { id: 1 }, unique: true }
    ]);

    console.log('✅ Indexes created');
  }

  async fetchReciters() {
    console.log('🎤 Fetching reciters...');
    try {
      const formattedReciters = RECITERS.map(reciter => ({
        id: reciter.id,
        name: reciter.name,
        arabicName: reciter.arabicName,
        style: reciter.style,
        quality: reciter.quality,
        source: SOURCES.alquran_cloud,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      await this.db.collection(collections.quran_reciters).insertMany(formattedReciters, { ordered: false });
      this.stats.reciters = formattedReciters.length;
      console.log(`✅ Imported ${formattedReciters.length} reciters`);
      
      return formattedReciters;
    } catch (error) {
      console.error('❌ Error fetching reciters:', error.message);
      this.stats.errors++;
      throw error;
    }
  }

  async fetchAudioForReciter(reciter) {
    console.log(`🎵 Fetching audio for ${reciter.name}...`);
    
    try {
      // Fetch audio files by chapter (surah)
      const response = await axios.get(`${ALQURAN_CLOUD_BASE_URL}/quran/arabic/${reciter.id}`);
      const audioData = response.data.data;
      
      const formattedAudio = audioData.map(ayah => ({
        reciter_id: reciter.id,
        reciter_name: reciter.name,
        surah: ayah.number,
        ayah: ayah.numberInSurah,
        juz: ayah.juz,
        manzil: ayah.manzil,
        page: ayah.page,
        ruku: ayah.ruku,
        hizbQuarter: ayah.hizbQuarter,
        sajda: ayah.sajda,
        audio_url: ayah.audio,
        audio_secondary: ayah.audioSecondary || [],
        text: ayah.text,
        source: SOURCES.alquran_cloud,
        license: SOURCES.license,
        attribution: SOURCES.attribution,
        fetched_at: new Date()
      }));

      // Insert in batches
      const batchSize = 100;
      for (let i = 0; i < formattedAudio.length; i += batchSize) {
        const batch = formattedAudio.slice(i, i + batchSize);
        await this.db.collection(collections.quran_audio).insertMany(batch, { ordered: false });
      }

      this.stats.audio_files += formattedAudio.length;
      console.log(`✅ Imported ${formattedAudio.length} audio files for ${reciter.name}`);
      
      return formattedAudio;
    } catch (error) {
      console.error(`❌ Error fetching audio for ${reciter.name}:`, error.message);
      this.stats.errors++;
      
      // Fallback: create placeholder records with URL pattern
      console.log(`🔄 Creating placeholder audio URLs for ${reciter.name}...`);
      const placeholderAudio = [];
      
      for (let surah = 1; surah <= 114; surah++) {
        // Get verse count for this surah (approximate)
        const verseCount = this.getVerseCount(surah);
        
        for (let ayah = 1; ayah <= verseCount; ayah++) {
          placeholderAudio.push({
            reciter_id: reciter.id,
            reciter_name: reciter.name,
            surah: ayah,
            ayah: ayah,
            audio_url: `https://download.quranicaudio.com/quran/${reciter.id}/${String(surah).padStart(3, '0')}${String(ayah).padStart(3, '0')}.mp3`,
            source: SOURCES.alquran_cloud,
            license: SOURCES.license,
            attribution: SOURCES.attribution,
            placeholder: true,
            fetched_at: new Date()
          });
        }
      }

      // Insert placeholders in batches
      const batchSize = 100;
      for (let i = 0; i < placeholderAudio.length; i += batchSize) {
        const batch = placeholderAudio.slice(i, i + batchSize);
        await this.db.collection(collections.quran_audio).insertMany(batch, { ordered: false });
      }

      this.stats.audio_files += placeholderAudio.length;
      console.log(`✅ Created ${placeholderAudio.length} placeholder audio files for ${reciter.name}`);
      
      return placeholderAudio;
    }
  }

  getVerseCount(surah) {
    // Approximate verse counts for each surah
    const verseCounts = {
      1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
      11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
      21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60,
      31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85,
      41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 50: 45,
      51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22, 59: 24, 60: 13,
      61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52, 69: 52, 70: 44,
      71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40, 79: 46, 80: 42,
      81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26, 89: 30, 90: 26,
      91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11,
      101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3,
      111: 5, 112: 4, 113: 5, 114: 6
    };
    
    return verseCounts[surah] || 6; // Default to 6 for unknown surahs
  }

  async saveImportMetadata() {
    const metadata = {
      type: 'quran_audio',
      version: '1.0',
      stats: this.stats,
      sources: SOURCES,
      reciters: RECITERS,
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
      const existingImport = await this.db.collection(collections.import_metadata).findOne({ type: 'quran_audio' });
      if (existingImport) {
        console.log('⚠️  Quran audio data already imported. Use --force to reimport.');
        return;
      }

      // Fetch reciters
      const reciters = await this.fetchReciters();

      // Process each reciter
      for (const reciter of reciters) {
        await this.fetchAudioForReciter(reciter);
        
        // Delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      await this.saveImportMetadata();

      console.log('\n🎉 Quran audio import completed successfully!');
      console.log('📊 Statistics:');
      console.log(`   Reciters: ${this.stats.reciters}`);
      console.log(`   Audio files: ${this.stats.audio_files}`);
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
    await this.db.collection(collections.quran_audio).deleteMany({});
    await this.db.collection(collections.quran_reciters).deleteMany({});
    await this.db.collection(collections.import_metadata).deleteMany({ type: 'quran_audio' });
    
    console.log('🗑️  Existing data cleared');
    await this.disconnect();
    
    await this.run();
  }
}

// CLI interface
if (require.main === module) {
  const seeder = new QuranAudioSeeder();
  const force = process.argv.includes('--force');
  
  if (force) {
    seeder.forceReimport().catch(console.error);
  } else {
    seeder.run().catch(console.error);
  }
}

module.exports = QuranAudioSeeder;
