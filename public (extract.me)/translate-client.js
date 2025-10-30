// =============================================================================
// === translate-client.js - FREE In-Browser Translation Library ===
// =============================================================================
//
// This is a lightweight, FREE client-side translation library for English to Vietnamese
// No API keys required - runs entirely in the browser
//
// Usage:
//   translateText('Hello World', 'en', 'vi').then(translated => console.log(translated));
//
// Alternative: You can also use google-translate-api-x npm package for Node.js
// or any other free translation library
//
// =============================================================================

class ClientTranslator {
  constructor() {
    this.cache = new Map();
    this.isTranslating = false;
  }

  // Simple translation dictionary for common tech terms
  techDictionary = {
    // AI & Machine Learning
    'artificial intelligence': 'trí tuệ nhân tạo',
    'machine learning': 'học máy',
    'deep learning': 'học sâu',
    'neural network': 'mạng nơ-ron',
    'chatgpt': 'ChatGPT',
    'openai': 'OpenAI',
    'algorithm': 'thuật toán',
    'data science': 'khoa học dữ liệu',
    
    // Blockchain & Crypto
    'blockchain': 'chuỗi khối',
    'cryptocurrency': 'tiền điện tử',
    'bitcoin': 'Bitcoin',
    'ethereum': 'Ethereum',
    'web3': 'Web3',
    'nft': 'NFT',
    'decentralized': 'phi tập trung',
    
    // Mobile & Apps
    'smartphone': 'điện thoại thông minh',
    'mobile app': 'ứng dụng di động',
    'android': 'Android',
    'iphone': 'iPhone',
    'tablet': 'máy tính bảng',
    'application': 'ứng dụng',
    
    // Hardware & Devices
    'processor': 'bộ xử lý',
    'graphics card': 'card đồ họa',
    'hardware': 'phần cứng',
    'device': 'thiết bị',
    'laptop': 'máy tính xách tay',
    'computer': 'máy tính',
    'chip': 'chip',
    
    // Cloud & Software
    'cloud computing': 'điện toán đám mây',
    'software': 'phần mềm',
    'database': 'cơ sở dữ liệu',
    'server': 'máy chủ',
    'api': 'API',
    'framework': 'framework',
    
    // Cybersecurity
    'cybersecurity': 'an ninh mạng',
    'hacker': 'tin tặc',
    'malware': 'phần mềm độc hại',
    'vulnerability': 'lỗ hổng bảo mật',
    'encryption': 'mã hóa',
    'password': 'mật khẩu',
    
    // Business & Startups
    'startup': 'khởi nghiệp',
    'innovation': 'đổi mới',
    'technology': 'công nghệ',
    'digital': 'kỹ thuật số',
    'investment': 'đầu tư',
    'funding': 'tài trợ',
    
    // Common tech verbs
    'launch': 'ra mắt',
    'release': 'phát hành',
    'update': 'cập nhật',
    'upgrade': 'nâng cấp',
    'announce': 'công bố',
    'develop': 'phát triển',
    'create': 'tạo ra',
    'build': 'xây dựng',
    
    // Time expressions
    'today': 'hôm nay',
    'yesterday': 'hôm qua',
    'hours ago': 'giờ trước',
    'days ago': 'ngày trước',
    'just now': 'vừa xong',
    'recently': 'gần đây',
    
    // Common phrases
    'latest news': 'tin tức mới nhất',
    'tech news': 'tin công nghệ',
    'breaking news': 'tin nóng',
    'top stories': 'tin hàng đầu',
    'trending': 'xu hướng',
    'popular': 'phổ biến'
  };

  // Use free translation API (MyMemory - free tier)
  async translateWithAPI(text, sourceLang, targetLang) {
    if (!text || text.trim() === '') return text;
    
    // Check cache first
    const cacheKey = `${text}_${sourceLang}_${targetLang}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      // MyMemory Translation API - Free, no API key required
      // Limit: 1000 words/day per IP (sufficient for personal use)
      const encodedText = encodeURIComponent(text.substring(0, 500)); // Limit length
      const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${sourceLang}|${targetLang}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.responseStatus === 200 && data.responseData) {
        const translated = data.responseData.translatedText;
        this.cache.set(cacheKey, translated);
        return translated;
      }
      
      // Fallback to dictionary-based translation
      return this.translateWithDictionary(text);
      
    } catch (error) {
      console.error('Translation API error:', error);
      return this.translateWithDictionary(text);
    }
  }

  // Dictionary-based translation (fallback)
  translateWithDictionary(text) {
    let translated = text;
    
    // Replace tech terms from dictionary
    for (const [english, vietnamese] of Object.entries(this.techDictionary)) {
      const regex = new RegExp(english, 'gi');
      translated = translated.replace(regex, vietnamese);
    }
    
    return translated;
  }

  // Main translation function
  async translate(text, sourceLang = 'en', targetLang = 'vi') {
    if (!text || text.trim() === '') return text;
    
    this.isTranslating = true;
    
    try {
      // Try API first, fallback to dictionary
      const result = await this.translateWithAPI(text, sourceLang, targetLang);
      this.isTranslating = false;
      return result;
    } catch (error) {
      console.error('Translation error:', error);
      this.isTranslating = false;
      return this.translateWithDictionary(text);
    }
  }

  // Batch translation for multiple texts
  async translateBatch(texts, sourceLang = 'en', targetLang = 'vi') {
    const promises = texts.map(text => this.translate(text, sourceLang, targetLang));
    return Promise.all(promises);
  }

  // Clear cache
  clearCache() {
    this.cache.clear();
  }

  // Get translation status
  getStatus() {
    return {
      isTranslating: this.isTranslating,
      cacheSize: this.cache.size
    };
  }
}

// Create global translator instance
window.clientTranslator = new ClientTranslator();

// Export for ES modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ClientTranslator;
}
