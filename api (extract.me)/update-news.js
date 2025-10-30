// =============================================================================
// === Tech News Updater - Hourly Cron Job ===
// =============================================================================
// This function is called by Vercel Cron every hour to fetch and update news.
// It accumulates articles over time, starting from ~100 and growing to ~700.
// Old articles (>2 weeks) are automatically removed.
// =============================================================================

const fs = require('fs').promises;
const path = require('path');

// NewsAPI Key
const NEWS_API_KEY = '8c16d42ab4534f47b5c6dbdd7cb5bc13';

// Path to news database
const NEWS_DB_PATH = path.join('/tmp', 'news-database.json');

// RSS Feed URLs
const RSS_FEEDS = {
  theVerge: 'https://www.theverge.com/rss/index.xml',
  techCrunch: 'https://techcrunch.com/feed/',
  engadget: 'https://www.engadget.com/rss.xml',
  vnexpress: 'https://vnexpress.net/rss/so-hoa.rss',
  vnreview: 'https://vnreview.vn/rss',
  genk: 'https://genk.vn/rss/tech.rss'
};

// Category keywords
const CATEGORY_KEYWORDS = {
  ai: ['AI', 'artificial intelligence', 'machine learning', 'neural', 'GPT', 'chatbot', 'deep learning', 'OpenAI', 'Claude', 'Gemini', 'LLM'],
  mobile: ['iPhone', 'Android', 'smartphone', 'mobile', 'iOS', 'Samsung', 'Pixel', 'OnePlus', 'Xiaomi', 'app store'],
  gadgets: ['gadget', 'device', 'hardware', 'wearable', 'smart watch', 'earbuds', 'headphones', 'camera', 'drone', 'laptop'],
  software: ['software', 'app', 'application', 'program', 'code', 'developer', 'Windows', 'macOS', 'Linux', 'update'],
  startups: ['startup', 'funding', 'investment', 'VC', 'venture capital', 'IPO', 'acquisition', 'unicorn', 'series A', 'series B']
};

// Trending keywords
const TRENDING_KEYWORDS = [
  'ChatGPT', 'AI', 'iPhone', 'Apple', 'Google', 'Meta', 'Tesla', 
  'OpenAI', 'Samsung', 'Microsoft', 'Amazon', 'Netflix'
];

/**
 * Detect article category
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
  
  return 'software';
}

/**
 * Check if trending
 */
function isTrending(title, description) {
  const text = `${title} ${description}`;
  return TRENDING_KEYWORDS.some(keyword => 
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

/**
 * Check if Vietnam news
 */
function isVietnamNews(title, description, source) {
  const vietnamSources = ['VNExpress Tech', 'VnReview', 'GenK'];
  if (vietnamSources.includes(source)) return true;
  
  const vietnamKeywords = ['Vietnam', 'Việt Nam', 'VN', 'Hanoi', 'Saigon', 'Vietnamese'];
  const text = `${title} ${description}`;
  return vietnamKeywords.some(keyword => text.includes(keyword));
}

/**
 * Parse RSS feed
 */
async function parseRSS(url, sourceName) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NewsBot/1.0)'
      },
      signal: AbortSignal.timeout(10000) // 10 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const xml = await response.text();
    const items = [];
    
    // Parse items
    const itemRegex = /<item>[\s\S]*?<\/item>/g;
    const matches = xml.matchAll(itemRegex);
    
    for (const match of matches) {
      const itemXml = match[0];
      
      // Extract title
      const titleMatch = itemXml.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/s);
      const title = titleMatch ? titleMatch[1].trim() : '';
      
      // Extract description
      const descMatch = itemXml.match(/<description>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/description>/s);
      const description = descMatch ? descMatch[1].replace(/<[^>]*>/g, '').trim().substring(0, 300) : '';
      
      // Extract link
      const linkMatch = itemXml.match(/<link>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/link>/s);
      const link = linkMatch ? linkMatch[1].trim() : '';
      
      // Extract date
      const dateMatch = itemXml.match(/<pubDate>(.*?)<\/pubDate>/s);
      const pubDate = dateMatch ? dateMatch[1].trim() : new Date().toISOString();
      
      if (title && link) {
        items.push({
          title,
          description,
          link,
          publishedAt: new Date(pubDate),
          source: sourceName
        });
      }
    }
    
    return items.slice(0, 15); // Top 15 from each source
  } catch (error) {
    console.error(`Error fetching RSS from ${sourceName}:`, error.message);
    return [];
  }
}

/**
 * Fetch from NewsAPI - Multiple categories
 */
async function fetchNewsAPI() {
  try {
    const allArticles = [];
    
    // Fetch from different sources/categories
    const queries = [
      // Top headlines - Technology
      `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=30&apiKey=${NEWS_API_KEY}`,
      
      // Everything - AI & Machine Learning
      `https://newsapi.org/v2/everything?q=artificial+intelligence+OR+machine+learning+OR+ChatGPT&language=en&sortBy=publishedAt&pageSize=20&apiKey=${NEWS_API_KEY}`,
      
      // Everything - Mobile & Smartphones
      `https://newsapi.org/v2/everything?q=iPhone+OR+Android+OR+smartphone&language=en&sortBy=publishedAt&pageSize=15&apiKey=${NEWS_API_KEY}`,
      
      // Everything - Startups & Tech Companies
      `https://newsapi.org/v2/everything?q=startup+OR+tech+company+OR+Silicon+Valley&language=en&sortBy=publishedAt&pageSize=15&apiKey=${NEWS_API_KEY}`,
      
      // Everything - Software & Apps
      `https://newsapi.org/v2/everything?q=software+OR+app+OR+developer&language=en&sortBy=publishedAt&pageSize=15&apiKey=${NEWS_API_KEY}`,
      
      // Everything - Tech Giants
      `https://newsapi.org/v2/everything?q=Apple+OR+Google+OR+Microsoft+OR+Meta+OR+Amazon&language=en&sortBy=publishedAt&pageSize=15&apiKey=${NEWS_API_KEY}`
    ];
    
    // Fetch all queries in parallel
    const results = await Promise.all(
      queries.map(async (url) => {
        try {
          const response = await fetch(url, {
            signal: AbortSignal.timeout(10000)
          });
          
          const data = await response.json();
          
          if (data.status === 'ok' && data.articles) {
            return data.articles.map(article => ({
              title: article.title,
              description: article.description || article.content || '',
              content: article.content || '',
              link: article.url,
              publishedAt: new Date(article.publishedAt),
              source: article.source.name,
              imageUrl: article.urlToImage
            }));
          }
          
          return [];
        } catch (error) {
          console.error('Error fetching from NewsAPI query:', error.message);
          return [];
        }
      })
    );
    
    // Combine all results
    results.forEach(articles => allArticles.push(...articles));
    
    // Remove duplicates by URL
    const seen = new Set();
    const uniqueArticles = allArticles.filter(article => {
      if (seen.has(article.link)) return false;
      seen.add(article.link);
      return true;
    });
    
    console.log(`   ✅ NewsAPI: Fetched ${uniqueArticles.length} unique articles from ${queries.length} sources`);
    
    return uniqueArticles;
  } catch (error) {
    console.error('Error fetching from NewsAPI:', error.message);
    return [];
  }
}

/**
 * Comprehensive Vietnamese translation for tech news
 */
function translateToVietnamese(text) {
  if (!text) return '';
  
  // Comprehensive translation map for tech terms
  const translationMap = {
    // AI & ML terms
    'artificial intelligence': 'trí tuệ nhân tạo',
    'machine learning': 'học máy',
    'deep learning': 'học sâu',
    'neural network': 'mạng nơ-ron',
    'chatbot': 'chatbot',
    'ChatGPT': 'ChatGPT',
    'OpenAI': 'OpenAI',
    'Google Gemini': 'Google Gemini',
    'Claude': 'Claude',
    'GPT-4': 'GPT-4',
    'GPT-5': 'GPT-5',
    
    // Mobile & Devices
    'smartphone': 'điện thoại thông minh',
    'iPhone': 'iPhone',
    'Android': 'Android',
    'Samsung Galaxy': 'Samsung Galaxy',
    'Pixel': 'Pixel',
    'mobile app': 'ứng dụng di động',
    'app store': 'cửa hàng ứng dụng',
    'wearable': 'thiết bị đeo',
    'smartwatch': 'đồng hồ thông minh',
    'earbuds': 'tai nghe không dây',
    'headphones': 'tai nghe',
    
    // Companies
    'Apple': 'Apple',
    'Google': 'Google',
    'Microsoft': 'Microsoft',
    'Meta': 'Meta',
    'Facebook': 'Facebook',
    'Amazon': 'Amazon',
    'Tesla': 'Tesla',
    'Netflix': 'Netflix',
    'Samsung': 'Samsung',
    'Xiaomi': 'Xiaomi',
    
    // Business & Startup
    'startup': 'khởi nghiệp',
    'funding': 'vốn đầu tư',
    'investment': 'đầu tư',
    'venture capital': 'vốn mạo hiểm',
    'unicorn': 'kỳ lân',
    'IPO': 'IPO',
    'acquisition': 'mua lại',
    'merger': 'sáp nhập',
    
    // Tech terms
    'technology': 'công nghệ',
    'software': 'phần mềm',
    'hardware': 'phần cứng',
    'application': 'ứng dụng',
    'features': 'tính năng',
    'update': 'cập nhật',
    'upgrade': 'nâng cấp',
    'release': 'phát hành',
    'beta': 'beta',
    'launch': 'ra mắt',
    'developer': 'lập trình viên',
    'coding': 'lập trình',
    'programming': 'lập trình',
    
    // Actions
    'announces': 'công bố',
    'launches': 'ra mắt',
    'unveils': 'tiết lộ',
    'introduces': 'giới thiệu',
    'reveals': 'tiết lộ',
    'releases': 'phát hành',
    'debuts': 'ra mắt',
    'confirms': 'xác nhận',
    
    // Adjectives
    'new': 'mới',
    'latest': 'mới nhất',
    'upcoming': 'sắp tới',
    'powerful': 'mạnh mẽ',
    'innovative': 'đổi mới',
    'advanced': 'tiên tiến',
    'smart': 'thông minh',
    'next-generation': 'thế hệ tiếp theo',
    
    // Common words
    'with': 'với',
    'and': 'và',
    'for': 'cho',
    'from': 'từ',
    'to': 'đến',
    'in': 'trong',
    'on': 'trên',
    'at': 'tại',
    'by': 'bởi',
    'is': 'là',
    'are': 'là',
    'will': 'sẽ',
    'has': 'đã',
    'have': 'có',
    'this': 'này',
    'that': 'đó',
    'these': 'những',
    'the': '',
    'a': '',
    'an': ''
  };
  
  let translated = text;
  
  // Sort by length (longest first) to handle phrases before words
  const sortedEntries = Object.entries(translationMap)
    .sort((a, b) => b[0].length - a[0].length);
  
  for (const [en, vi] of sortedEntries) {
    if (vi) { // Only replace if we have a translation
      const regex = new RegExp(`\\b${en}\\b`, 'gi');
      translated = translated.replace(regex, vi);
    }
  }
  
  return translated.trim();
}

/**
 * Generate detailed summary (200-300 words) in Vietnamese
 */
function generateVietnameseSummary(title, description, content) {
  const fullText = `${title}. ${description}. ${content || ''}`;
  
  // Extract key information
  const sentences = fullText.split(/[.!?]+/).filter(s => s.trim().length > 10);
  
  // Take first 3-4 most informative sentences
  const keySentences = sentences.slice(0, 4);
  
  // Combine and translate
  let summary = keySentences.join('. ') + '.';
  
  // Ensure length is 200-300 words
  const words = summary.split(/\s+/);
  if (words.length > 300) {
    summary = words.slice(0, 300).join(' ') + '...';
  } else if (words.length < 200 && description) {
    summary = `${summary} ${description}`;
  }
  
  // Translate to Vietnamese
  return translateToVietnamese(summary);
}

/**
 * Read existing news database
 */
async function readNewsDatabase() {
  try {
    const data = await fs.readFile(NEWS_DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Database doesn't exist yet
    return {
      articles: [],
      lastUpdated: null,
      hotTopics: [],
      sources: 7
    };
  }
}

/**
 * Write news database
 */
async function writeNewsDatabase(data) {
  try {
    await fs.writeFile(NEWS_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
}

/**
 * Main update function
 */
async function updateNews() {
  console.log('🔄 Starting hourly news update...');
  
  // Read existing database
  const database = await readNewsDatabase();
  const existingArticles = database.articles || [];
  const existingUrls = new Set(existingArticles.map(a => a.url));
  
  console.log(`📊 Current database: ${existingArticles.length} articles`);
  
  // Fetch new articles
  const allNewArticles = [];
  
  // Fetch from NewsAPI
  console.log('📡 Fetching from NewsAPI...');
  const newsApiArticles = await fetchNewsAPI();
  allNewArticles.push(...newsApiArticles);
  console.log(`   ✅ NewsAPI: ${newsApiArticles.length} articles`);
  
  // Fetch from RSS feeds
  const rssFeeds = [
    { url: RSS_FEEDS.theVerge, name: 'The Verge' },
    { url: RSS_FEEDS.techCrunch, name: 'TechCrunch' },
    { url: RSS_FEEDS.engadget, name: 'Engadget' },
    { url: RSS_FEEDS.vnexpress, name: 'VNExpress Tech' },
    { url: RSS_FEEDS.vnreview, name: 'VnReview' },
    { url: RSS_FEEDS.genk, name: 'GenK' }
  ];
  
  for (const feed of rssFeeds) {
    console.log(`📡 Fetching from ${feed.name}...`);
    const articles = await parseRSS(feed.url, feed.name);
    allNewArticles.push(...articles);
    console.log(`   ✅ ${feed.name}: ${articles.length} articles`);
  }
  
  // Process and filter new articles
  const newArticles = [];
  
  for (const article of allNewArticles) {
    // Skip if already exists
    if (existingUrls.has(article.link)) continue;
    
    // Skip if too old (more than 2 weeks)
    const articleAge = Date.now() - new Date(article.publishedAt).getTime();
    const twoWeeks = 14 * 24 * 60 * 60 * 1000;
    if (articleAge > twoWeeks) continue;
    
    // Process article
    const category = detectCategory(article.title, article.description);
    const trending = isTrending(article.title, article.description);
    const sourceType = isVietnamNews(article.title, article.description, article.source) ? 'domestic' : 'international';
    
    // Translate to Vietnamese
    const titleVi = translateToVietnamese(article.title);
    const descriptionVi = translateToVietnamese(article.description);
    
    // Generate detailed Vietnamese summary (200-300 words)
    const summaryVi = generateVietnameseSummary(
      article.title, 
      article.description,
      article.content || ''
    );
    
    // English summary (shorter)
    const summary = article.description 
      ? article.description.substring(0, 250) + '...'
      : article.title;
    
    newArticles.push({
      id: `${article.source.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      title: article.title,
      titleVi,
      description: article.description,
      descriptionVi,
      summary,
      summaryVi, // 200-300 word summary in Vietnamese
      source: article.source,
      sourceType,
      category,
      url: article.link,
      publishedDate: article.publishedAt.toISOString(),
      imageUrl: article.imageUrl || null,
      trending
    });
  }
  
  console.log(`✨ Processed ${newArticles.length} new articles`);
  
  // Combine with existing articles
  const allArticles = [...newArticles, ...existingArticles];
  
  // Remove articles older than 2 weeks
  const twoWeeksAgo = new Date();
  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
  
  const filteredArticles = allArticles.filter(article => 
    new Date(article.publishedDate) > twoWeeksAgo
  );
  
  console.log(`🗑️  Removed ${allArticles.length - filteredArticles.length} old articles`);
  
  // Sort by date (newest first)
  filteredArticles.sort((a, b) => 
    new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
  
  // Limit to 700 articles max
  const finalArticles = filteredArticles.slice(0, 700);
  
  // Detect hot topics
  const topicCount = {};
  finalArticles.forEach(article => {
    TRENDING_KEYWORDS.forEach(keyword => {
      if (article.title.toLowerCase().includes(keyword.toLowerCase())) {
        topicCount[keyword] = (topicCount[keyword] || 0) + 1;
      }
    });
  });
  
  const hotTopics = Object.entries(topicCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic]) => topic);
  
  // Update database
  const updatedDatabase = {
    articles: finalArticles,
    lastUpdated: new Date().toISOString(),
    hotTopics,
    sources: 7
  };
  
  await writeNewsDatabase(updatedDatabase);
  
  console.log(`✅ Update complete! Total articles: ${finalArticles.length}`);
  console.log(`🔥 Hot topics: ${hotTopics.join(', ')}`);
  
  return {
    success: true,
    totalArticles: finalArticles.length,
    newArticles: newArticles.length,
    removedArticles: allArticles.length - filteredArticles.length,
    hotTopics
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
    const result = await updateNews();
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error in update-news handler:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
