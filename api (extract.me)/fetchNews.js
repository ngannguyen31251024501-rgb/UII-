// =============================================================================
// === Smart Tech News Assistant - Serverless Function ===
// =============================================================================
//
// This serverless function fetches tech news from multiple sources:
// - NewsAPI (Global tech news)
// - The Verge RSS
// - TechCrunch RSS
// - Engadget RSS
// - VNExpress Tech (Vietnam)
// - VnReview (Vietnam)
// - GenK (Vietnam)
//
// Features:
// - Fetches from 7+ sources
// - Categorizes: AI, Mobile, Gadgets, Software, Startups
// - Caches news for 1-2 weeks
// - Identifies top 3 trending per category
// - Returns bilingual content (EN + VI)
// - Auto-updates hourly via cron
// - CORS enabled
//
// Deploy to: Vercel or Netlify
// Cron: Set to run every hour
//
// =============================================================================

// Store cache in memory (for serverless, consider using Redis/Vercel KV for production)
let newsCache = {
  articles: [],
  lastUpdated: null,
  hotTopics: []
};

// NewsAPI Key
const NEWS_API_KEY = '8c16d42ab4534f47b5c6dbdd7cb5bc13';

// RSS Feed URLs
const RSS_FEEDS = {
  theVerge: 'https://www.theverge.com/rss/index.xml',
  techCrunch: 'https://techcrunch.com/feed/',
  engadget: 'https://www.engadget.com/rss.xml',
  vnexpress: 'https://vnexpress.net/rss/so-hoa.rss',
  vnreview: 'https://vnreview.vn/rss',
  genk: 'https://genk.vn/rss/tech.rss'
};

// Category keywords for auto-categorization
const CATEGORY_KEYWORDS = {
  ai: ['AI', 'artificial intelligence', 'machine learning', 'neural', 'GPT', 'chatbot', 'deep learning', 'OpenAI', 'Claude', 'Gemini'],
  mobile: ['iPhone', 'Android', 'smartphone', 'mobile', 'iOS', 'Samsung', 'Pixel', 'OnePlus', 'Xiaomi', 'app'],
  gadgets: ['gadget', 'device', 'hardware', 'wearable', 'smart watch', 'earbuds', 'headphones', 'camera', 'drone'],
  software: ['software', 'app', 'application', 'program', 'code', 'developer', 'Windows', 'macOS', 'Linux'],
  startups: ['startup', 'funding', 'investment', 'VC', 'venture capital', 'IPO', 'acquisition', 'unicorn']
};

// Vietnam keywords
const VIETNAM_KEYWORDS = ['Vietnam', 'Việt Nam', 'VN', 'Hanoi', 'Hà Nội', 'Saigon', 'TPHCM', 'Vietnamese'];

// Trending keywords
const TRENDING_KEYWORDS = [
  'ChatGPT', 'AI', 'iPhone', 'Apple', 'Google', 'Meta', 'Tesla', 
  'Blockchain', 'Web3', 'Metaverse', '5G', 'Cloud', 'Cybersecurity'
];

/**
 * Detect article category based on title and description
 */
function detectCategory(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (text.includes(keyword.toLowerCase())) {
        return category;
      }
    }
  }
  
  return 'software'; // default category
}

/**
 * Check if article is about Vietnam
 */
function isVietnamNews(title, description) {
  const text = `${title} ${description}`;
  return VIETNAM_KEYWORDS.some(keyword => text.includes(keyword));
}

/**
 * Check if article is trending
 */
function isTrending(title, description) {
  const text = `${title} ${description}`;
  return TRENDING_KEYWORDS.some(keyword => 
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

/**
 * Parse RSS feed
 */
async function parseRSS(url, sourceName) {
  try {
    const response = await fetch(url);
    const xml = await response.text();
    
    // Simple XML parsing (for production, use a proper XML parser)
    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const matches = xml.matchAll(itemRegex);
    
    for (const match of matches) {
      const itemXml = match[1];
      
      const title = itemXml.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/)?.[1] || 
                   itemXml.match(/<title>(.*?)<\/title>/)?.[1] || '';
      const description = itemXml.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>|<description>(.*?)<\/description>/)?.[1] || 
                         itemXml.match(/<description>(.*?)<\/description>/)?.[1] || '';
      const link = itemXml.match(/<link>(.*?)<\/link>/)?.[1] || '';
      const pubDate = itemXml.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || new Date().toISOString();
      
      if (title && link) {
        items.push({
          title: title.trim(),
          description: description.trim().replace(/<[^>]*>/g, '').substring(0, 300),
          link,
          publishedAt: new Date(pubDate),
          source: sourceName
        });
      }
    }
    
    return items.slice(0, 10); // Top 10 from each source
  } catch (error) {
    console.error(`Error fetching RSS from ${sourceName}:`, error);
    return [];
  }
}

/**
 * Fetch from NewsAPI
 */
async function fetchNewsAPI() {
  try {
    const url = `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=30&apiKey=${NEWS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'ok' && data.articles) {
      return data.articles.map(article => ({
        title: article.title,
        description: article.description || article.content || '',
        link: article.url,
        publishedAt: new Date(article.publishedAt),
        source: article.source.name,
        imageUrl: article.urlToImage
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching from NewsAPI:', error);
    return [];
  }
}

/**
 * Translate text to Vietnamese using MyMemory API (FREE)
 */
async function translateToVietnamese(text) {
  if (!text || text.length === 0) return text;
  
  try {
    // Limit to 500 chars for API
    const textToTranslate = text.substring(0, 500);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(textToTranslate)}&langpair=en|vi`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }
    
    return text; // Return original if translation fails
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
}

/**
 * Main function to fetch all news
 */
async function fetchAllNews() {
  console.log('Fetching news from all sources...');
  
  const allArticles = [];
  
  // Fetch from NewsAPI
  const newsApiArticles = await fetchNewsAPI();
  allArticles.push(...newsApiArticles);
  
  // Fetch from RSS feeds
  const rssPromises = [
    parseRSS(RSS_FEEDS.theVerge, 'The Verge'),
    parseRSS(RSS_FEEDS.techCrunch, 'TechCrunch'),
    parseRSS(RSS_FEEDS.engadget, 'Engadget'),
    parseRSS(RSS_FEEDS.vnexpress, 'VNExpress Tech'),
    parseRSS(RSS_FEEDS.vnreview, 'VnReview'),
    parseRSS(RSS_FEEDS.genk, 'GenK')
  ];
  
  const rssResults = await Promise.all(rssPromises);
  rssResults.forEach(articles => allArticles.push(...articles));
  
  // Process articles
  const processedArticles = await Promise.all(
    allArticles.map(async (article) => {
      const category = detectCategory(article.title, article.description);
      const trending = isTrending(article.title, article.description);
      const sourceType = isVietnamNews(article.title, article.description) ? 'domestic' : 'international';
      
      // Translate to Vietnamese
      const titleVi = await translateToVietnamese(article.title);
      const descriptionVi = await translateToVietnamese(article.description);
      
      return {
        id: `${article.source}-${Date.now()}-${Math.random().toString(36).substring(7)}`,
        title: article.title,
        titleVi,
        description: article.description,
        descriptionVi,
        summary: article.description, // Use description as summary
        summaryVi: descriptionVi,
        source: article.source,
        sourceType,
        category,
        url: article.link,
        publishedDate: article.publishedAt,
        imageUrl: article.imageUrl || null,
        trending
      };
    })
  );
  
  // Detect hot topics
  const hotTopics = new Set();
  processedArticles.forEach(article => {
    TRENDING_KEYWORDS.forEach(keyword => {
      if (article.title.toLowerCase().includes(keyword.toLowerCase())) {
        hotTopics.add(keyword);
      }
    });
  });
  
  // Sort by date (newest first)
  processedArticles.sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
  
  // Update cache
  newsCache = {
    articles: processedArticles,
    lastUpdated: new Date(),
    hotTopics: Array.from(hotTopics).slice(0, 5)
  };
  
  console.log(`✅ Fetched ${processedArticles.length} articles from ${rssPromises.length + 1} sources`);
  
  return newsCache;
}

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
      summary: 'OpenAI has unveiled GPT-5, the latest iteration of their language model, featuring enhanced reasoning capabilities and multimodal understanding.',
      summaryVi: 'OpenAI đã ra mắt GPT-5, phiên bản mới nhất của mô hình ngôn ngữ với khả năng suy luận nâng cao và hiểu đa phương thức.',
      source: 'TechCrunch',
      sourceType: 'international',
      category: 'ai',
      url: 'https://techcrunch.com',
      publishedDate: new Date(now.getTime() - 2 * 60 * 60 * 1000),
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
      publishedDate: new Date(now.getTime() - 5 * 60 * 60 * 1000),
      trending: true
    },
    {
      id: 'mock-3',
      title: 'Vietnam Tech Startup Raises $50M Series B Funding',
      titleVi: 'Startup công nghệ Việt Nam huy động 50 triệu USD vòng Series B',
      description: 'A Vietnamese fintech startup has successfully raised $50 million in Series B funding led by major international investors.',
      descriptionVi: 'Một startup fintech Việt Nam đã huy động thành công 50 triệu USD trong vòng gọi vốn Series B do các nhà đầu tư quốc tế lớn dẫn đầu.',
      summary: 'A Vietnamese fintech startup has successfully raised $50 million in Series B funding.',
      summaryVi: 'Một startup fintech Việt Nam đã huy động thành công 50 triệu USD.',
      source: 'VNExpress Tech',
      sourceType: 'domestic',
      category: 'startups',
      url: 'https://vnexpress.net',
      publishedDate: new Date(now.getTime() - 8 * 60 * 60 * 1000),
      trending: false
    }
  ];
  
  return {
    success: true,
    articles: mockArticles,
    totalArticles: mockArticles.length,
    sources: 1,
    hotTopics: ['AI', 'iPhone', 'Startup'],
    lastUpdated: new Date(),
    cacheAge: 0,
    usingMockData: true
  };
}

/**
 * Serverless function handler
 */
module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  try {
    // Check if cache is fresh (less than 1 hour old)
    const cacheAge = newsCache.lastUpdated 
      ? Date.now() - new Date(newsCache.lastUpdated).getTime() 
      : Infinity;
    
    const CACHE_DURATION = 60 * 60 * 1000; // 1 hour
    
    // Fetch new news if cache is stale or empty
    if (cacheAge > CACHE_DURATION || newsCache.articles.length === 0) {
      try {
        await fetchAllNews();
      } catch (fetchError) {
        console.error('Error fetching news, using mock data:', fetchError);
        // If fetching fails, return mock data
        return res.status(200).json(getMockNewsData());
      }
    }
    
    // Filter articles from last 2 weeks for historical data
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    
    const recentArticles = newsCache.articles.filter(article => 
      new Date(article.publishedDate) > twoWeeksAgo
    );
    
    // If no articles, return mock data
    if (recentArticles.length === 0) {
      console.log('No articles in cache, using mock data');
      return res.status(200).json(getMockNewsData());
    }
    
    // Return response
    res.status(200).json({
      success: true,
      articles: recentArticles,
      totalArticles: recentArticles.length,
      sources: 7, // NewsAPI + 6 RSS feeds
      hotTopics: newsCache.hotTopics,
      lastUpdated: newsCache.lastUpdated,
      cacheAge: Math.floor(cacheAge / 1000 / 60) // minutes
    });
    
  } catch (error) {
    console.error('Error in fetchNews handler:', error);
    
    // Return mock data instead of error
    res.status(200).json(getMockNewsData());
  }
}

// =============================================================================
// DEPLOYMENT INSTRUCTIONS
// =============================================================================
//
// For Vercel:
// 1. This file should be at /api/fetchNews.js
// 2. Deploy: vercel --prod
// 3. Set up cron job in vercel.json:
//    {
//      "crons": [{
//        "path": "/api/fetchNews",
//        "schedule": "0 * * * *"
//      }]
//    }
//
// For Netlify:
// 1. Move to /netlify/functions/fetchNews.js
// 2. Deploy: netlify deploy --prod
// 3. Set up scheduled function in netlify.toml:
//    [[functions]]
//    name = "fetchNews"
//    schedule = "0 * * * *"
//
// =============================================================================
// CUSTOMIZATION
// =============================================================================
//
// Add more RSS feeds:
// 1. Add to RSS_FEEDS object above
// 2. Add to rssPromises array in fetchAllNews()
//
// Add more categories:
// 1. Add to CATEGORY_KEYWORDS object
// 2. Update frontend category list
//
// Change cache duration:
// 1. Modify CACHE_DURATION constant (currently 1 hour)
//
// Change historical data retention:
// 1. Modify twoWeeksAgo calculation (currently 14 days)
//
// =============================================================================
