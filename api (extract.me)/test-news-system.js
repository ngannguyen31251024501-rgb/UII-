// =============================================================================
// === News System Test Script ===
// =============================================================================
// This script tests the auto-updating news system and reports status.
// Run: node api/test-news-system.js
// =============================================================================

const fs = require('fs');

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function header(message) {
  console.log('');
  log('═'.repeat(70), 'cyan');
  log(`  ${message}`, 'cyan');
  log('═'.repeat(70), 'cyan');
  console.log('');
}

async function testNewsAPI() {
  header('TEST 1: NewsAPI Connection');
  
  const NEWS_API_KEY = '8c16d42ab4534f47b5c6dbdd7cb5bc13';
  const url = `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=5&apiKey=${NEWS_API_KEY}`;
  
  try {
    log('📡 Connecting to NewsAPI...', 'blue');
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'ok') {
      log(`✅ SUCCESS: NewsAPI is working`, 'green');
      log(`   Articles available: ${data.totalResults}`, 'green');
      log(`   Sample headline: "${data.articles[0]?.title}"`, 'green');
      return true;
    } else {
      log(`❌ FAILED: ${data.message}`, 'red');
      return false;
    }
  } catch (error) {
    log(`❌ ERROR: ${error.message}`, 'red');
    return false;
  }
}

async function testRSSFeeds() {
  header('TEST 2: RSS Feeds Connection');
  
  const feeds = [
    { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml' },
    { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
    { name: 'Engadget', url: 'https://www.engadget.com/rss.xml' }
  ];
  
  let successCount = 0;
  
  for (const feed of feeds) {
    try {
      log(`📡 Testing ${feed.name}...`, 'blue');
      const response = await fetch(feed.url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(5000)
      });
      
      if (response.ok) {
        const xml = await response.text();
        const itemCount = (xml.match(/<item>/g) || []).length;
        log(`✅ ${feed.name}: ${itemCount} articles found`, 'green');
        successCount++;
      } else {
        log(`❌ ${feed.name}: HTTP ${response.status}`, 'red');
      }
    } catch (error) {
      log(`❌ ${feed.name}: ${error.message}`, 'red');
    }
  }
  
  log('', 'reset');
  log(`Result: ${successCount}/${feeds.length} RSS feeds working`, successCount === feeds.length ? 'green' : 'yellow');
  return successCount > 0;
}

async function testUpdateFunction() {
  header('TEST 3: Update Function');
  
  try {
    log('📡 Testing update-news.js...', 'blue');
    
    // Import and run the update function
    const updateHandler = require('./update-news.js');
    
    const mockReq = { method: 'POST' };
    const mockRes = {
      setHeader: () => {},
      status: (code) => ({
        json: (data) => data,
        end: () => {}
      })
    };
    
    const result = await updateHandler(mockReq, mockRes);
    
    if (result && result.success) {
      log(`✅ SUCCESS: Update function works`, 'green');
      log(`   Total articles: ${result.totalArticles}`, 'green');
      log(`   New articles: ${result.newArticles}`, 'green');
      log(`   Hot topics: ${result.hotTopics?.join(', ') || 'None'}`, 'green');
      return true;
    } else {
      log(`❌ FAILED: Update returned unsuccessful`, 'red');
      return false;
    }
  } catch (error) {
    log(`❌ ERROR: ${error.message}`, 'red');
    log(`   This is normal if running locally (serverless functions need deployment)`, 'yellow');
    return false;
  }
}

async function testNewsEndpoint() {
  header('TEST 4: News Endpoint');
  
  try {
    log('📡 Testing news.js endpoint...', 'blue');
    
    const newsHandler = require('./news.js');
    
    const mockReq = { method: 'GET', query: {} };
    const mockRes = {
      setHeader: () => {},
      status: (code) => ({
        json: (data) => data,
        end: () => {}
      })
    };
    
    const result = await newsHandler(mockReq, mockRes);
    
    if (result && result.success) {
      log(`✅ SUCCESS: News endpoint works`, 'green');
      log(`   Articles: ${result.totalArticles}`, 'green');
      log(`   Last updated: ${result.lastUpdated}`, 'green');
      log(`   Using mock data: ${result.usingMockData}`, result.usingMockData ? 'yellow' : 'green');
      return true;
    } else {
      log(`❌ FAILED: News endpoint error`, 'red');
      return false;
    }
  } catch (error) {
    log(`❌ ERROR: ${error.message}`, 'red');
    return false;
  }
}

function testFileStructure() {
  header('TEST 5: File Structure');
  
  const requiredFiles = [
    'api/news.js',
    'api/update-news.js',
    'vercel.json',
    'components/TechNewsPageNew.tsx',
    'data/mockNewsData.ts'
  ];
  
  let allExist = true;
  
  for (const file of requiredFiles) {
    if (fs.existsSync(file)) {
      log(`✅ ${file}`, 'green');
    } else {
      log(`❌ ${file} - NOT FOUND`, 'red');
      allExist = false;
    }
  }
  
  return allExist;
}

function testVercelConfig() {
  header('TEST 6: Vercel Configuration');
  
  try {
    const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
    
    // Check if cron job is configured
    if (vercelConfig.crons && vercelConfig.crons.length > 0) {
      const cronJob = vercelConfig.crons.find(c => c.path === '/api/update-news');
      
      if (cronJob) {
        log(`✅ Cron job configured`, 'green');
        log(`   Path: ${cronJob.path}`, 'green');
        log(`   Schedule: ${cronJob.schedule}`, 'green');
        
        if (cronJob.schedule === '0 * * * *') {
          log(`   Frequency: Every hour ⏰`, 'green');
        }
        
        return true;
      } else {
        log(`❌ Cron job not found in vercel.json`, 'red');
        return false;
      }
    } else {
      log(`❌ No cron jobs configured`, 'red');
      return false;
    }
  } catch (error) {
    log(`❌ Error reading vercel.json: ${error.message}`, 'red');
    return false;
  }
}

async function runAllTests() {
  console.log('');
  log('🧪 NEWS SYSTEM TEST SUITE', 'magenta');
  log('Testing Auto-Updating News System', 'magenta');
  console.log('');
  
  const results = {
    fileStructure: testFileStructure(),
    vercelConfig: testVercelConfig(),
    newsAPI: await testNewsAPI(),
    rssFeeds: await testRSSFeeds(),
    newsEndpoint: await testNewsEndpoint(),
    updateFunction: await testUpdateFunction()
  };
  
  // Summary
  header('TEST SUMMARY');
  
  const total = Object.keys(results).length;
  const passed = Object.values(results).filter(r => r).length;
  
  Object.entries(results).forEach(([test, passed]) => {
    const status = passed ? '✅ PASS' : '❌ FAIL';
    const color = passed ? 'green' : 'red';
    const name = test.replace(/([A-Z])/g, ' $1').trim();
    log(`${status} - ${name}`, color);
  });
  
  console.log('');
  log('─'.repeat(70), 'cyan');
  
  if (passed === total) {
    log(`🎉 ALL TESTS PASSED (${passed}/${total})`, 'green');
    log('Your news system is ready for deployment!', 'green');
  } else {
    log(`⚠️  SOME TESTS FAILED (${passed}/${total})`, 'yellow');
    log('Review the failures above and fix before deploying.', 'yellow');
  }
  
  log('─'.repeat(70), 'cyan');
  console.log('');
  
  // Next steps
  header('NEXT STEPS');
  
  if (passed === total) {
    log('1. Deploy to Vercel:', 'blue');
    log('   vercel --prod', 'cyan');
    console.log('');
    
    log('2. Manually trigger first update:', 'blue');
    log('   curl -X POST https://your-project.vercel.app/api/update-news', 'cyan');
    console.log('');
    
    log('3. Verify news endpoint:', 'blue');
    log('   curl https://your-project.vercel.app/api/news', 'cyan');
    console.log('');
    
    log('4. Check cron jobs:', 'blue');
    log('   vercel cron ls', 'cyan');
  } else {
    log('Fix the failed tests above, then run this script again.', 'yellow');
  }
  
  console.log('');
}

// Run tests
runAllTests().catch(error => {
  log(`\n❌ CRITICAL ERROR: ${error.message}\n`, 'red');
  process.exit(1);
});
