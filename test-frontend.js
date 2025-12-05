async function testFrontendAPI() {
  try {
    console.log('Testing API from frontend perspective...');
    
    // Test like the frontend would
    const API_BASE_URL = 'http://localhost:3000';
    const response = await fetch(`${API_BASE_URL}/quran/surahs`);
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Data received:', JSON.stringify(data, null, 2));
    
    if (data.surahs && Array.isArray(data.surahs)) {
      console.log('✅ Success: Found', data.surahs.length, 'surahs');
      data.surahs.forEach((surah, i) => {
        console.log(`  ${i+1}. ${surah.name_ar} (${surah.english_name})`);
      });
    } else {
      console.log('❌ Error: Invalid response structure');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testFrontendAPI();
