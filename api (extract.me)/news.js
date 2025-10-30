// =============================================================================
// === Tech News API - Serves News Data ===
// =============================================================================
// This endpoint serves the cached news data to the frontend.
// It reads from the stored news database and returns articles.
// =============================================================================

const fs = require('fs').promises;
const path = require('path');

// Path to news database
const NEWS_DB_PATH = path.join('/tmp', 'news-database.json');

/**
 * Get mock news data as fallback
 */
function getMockNewsData() {
  const now = new Date();
  
  const mockArticles = [
    {
      id: 'mock-1',
      title: 'OpenAI Announces GPT-5 with Revolutionary Features',
      titleVi: 'OpenAI công bố GPT-5 với các tính năng cách mạng',
      description: 'OpenAI has unveiled GPT-5, the latest iteration of their language model, featuring enhanced reasoning capabilities and multimodal understanding.',
      descriptionVi: 'OpenAI đã ra mắt GPT-5, phiên bản mới nhất của mô hình ngôn ngữ với khả năng suy luận nâng cao và hiểu đa phương thức.',
      summary: 'OpenAI has unveiled GPT-5, the latest iteration of their language model.',
      summaryVi: 'OpenAI đã ra mắt GPT-5, phiên bản mới nhất của mô hình ngôn ngữ.',
      source: 'TechCrunch',
      sourceType: 'international',
      category: 'ai',
      url: 'https://techcrunch.com',
      publishedDate: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      trending: true
    },
    {
      id: 'mock-2',
      title: 'Apple Unveils iPhone 16 Pro with Advanced AI Camera',
      titleVi: 'Apple ra mắt iPhone 16 Pro với camera AI tiên tiến',
      description: 'Apple introduces the iPhone 16 Pro featuring an AI-powered camera system that can recognize and enhance scenes in real-time.',
      descriptionVi: 'Apple giới thiệu iPhone 16 Pro với hệ thống camera hỗ trợ AI có thể nhận diện và nâng cao cảnh trong thời gian thực.',
      summary: 'Apple introduces the iPhone 16 Pro featuring an AI-powered camera system.',
      summaryVi: 'Apple giới thiệu iPhone 16 Pro với hệ thống camera hỗ trợ AI.',
      source: 'The Verge',
      sourceType: 'international',
      category: 'mobile',
      url: 'https://theverge.com',
      publishedDate: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
      trending: true
    },
    {
      id: 'mock-3',
      title: 'Vietnam Tech Startup Raises $50M Series B Funding',
      titleVi: 'Startup công nghệ Việt Nam huy động 50 triệu USD vòng Series B',
      description: 'A Vietnamese fintech startup has successfully raised $50 million in Series B funding led by major international investors.',
      descriptionVi: 'Một startup fintech Việt Nam đã huy động thành công 50 triệu USD trong vòng gọi vốn Series B.',
      summary: 'A Vietnamese fintech startup has successfully raised $50 million in Series B funding.',
      summaryVi: 'Một startup fintech Việt Nam đã huy động thành công 50 triệu USD.',
      source: 'VNExpress Tech',
      sourceType: 'domestic',
      category: 'startups',
      url: 'https://vnexpress.net',
      publishedDate: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
      trending: false
    }
  ];
  
  return {
    success: true,
    articles: mockArticles,
    totalArticles: mockArticles.length,
    sources: 7,
    hotTopics: ['AI', 'iPhone', 'Startup'],
    lastUpdated: new Date().toISOString(),
    cacheAge: 0,
    usingMockData: true
  };
}

/**
 * Read news database
 */
async function readNewsDatabase() {
  try {
    const data = await fs.readFile(NEWS_DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Database doesn't exist yet, return empty
    return null;
  }
}

/**
 * Main handler
 */
module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  try {
    // Read from database
    const database = await readNewsDatabase();
    
    if (!database || !database.articles || database.articles.length === 0) {
      console.log('No database found, using mock data');
      return res.status(200).json(getMockNewsData());
    }
    
    // Calculate cache age
    const cacheAge = database.lastUpdated 
      ? Math.floor((Date.now() - new Date(database.lastUpdated).getTime()) / 1000 / 60)
      : 0;
    
    // Filter articles by time range if requested
    const { timeRange } = req.query;
    let filteredArticles = database.articles;
    
    if (timeRange) {
      const now = new Date();
      let cutoffDate;
      
      switch (timeRange) {
        case '1h':
          cutoffDate = new Date(now.getTime() - 60 * 60 * 1000);
          break;
        case '1d':
          cutoffDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
          break;
        case '3d':
          cutoffDate = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
          break;
        case '1w':
          cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        default:
          cutoffDate = null;
      }
      
      if (cutoffDate) {
        filteredArticles = database.articles.filter(article => 
          new Date(article.publishedDate) > cutoffDate
        );
      }
    }
    
    // Return news data
    return res.status(200).json({
      success: true,
      articles: filteredArticles,
      totalArticles: filteredArticles.length,
      totalInDatabase: database.articles.length,
      sources: database.sources || 7,
      hotTopics: database.hotTopics || [],
      lastUpdated: database.lastUpdated,
      cacheAge,
      usingMockData: false
    });
    
  } catch (error) {
    console.error('Error serving news:', error);
    return res.status(200).json(getMockNewsData());
  }
};
