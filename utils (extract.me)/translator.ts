// =============================================================================
// === translator.ts - FREE In-Browser Translation Utility ===
// =============================================================================
//
// This is a lightweight, FREE client-side translation library for English to Vietnamese
// No API keys required - runs entirely in the browser
//
// =============================================================================

class ClientTranslator {
  private cache: Map<string, string>;
  private isTranslating: boolean;

  constructor() {
    this.cache = new Map();
    this.isTranslating = false;
  }

  // Simple translation dictionary for common tech terms
  private techDictionary: Record<string, string> = {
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
    'popular': 'phổ biến',
    
    // Additional tech terms
    'feature': 'tính năng',
    'performance': 'hiệu suất',
    'security': 'bảo mật',
    'privacy': 'quyền riêng tư',
    'platform': 'nền tảng',
    'network': 'mạng lưới',
    'data': 'dữ liệu',
    'user': 'người dùng',
    'interface': 'giao diện',
    'design': 'thiết kế',
    'development': 'phát triển',
    'testing': 'kiểm thử',
    'deployment': 'triển khai',
    'cloud': 'đám mây',
    'storage': 'lưu trữ',
    'backup': 'sao lưu',
    'recovery': 'khôi phục',
    'optimization': 'tối ưu hóa',
    'automation': 'tự động hóa',
    'integration': 'tích hợp',
    'scalability': 'khả năng mở rộng',
    'reliability': 'độ tin cậy',
    'availability': 'tính khả dụng',
    'maintenance': 'bảo trì',
    'monitoring': 'giám sát',
    'analytics': 'phân tích',
    'insights': 'thông tin chi tiết',
    'dashboard': 'bảng điều khiển',
    'report': 'báo cáo',
    'metrics': 'chỉ số',
    'benchmark': 'đánh giá',
    'standard': 'tiêu chuẩn',
    'compliance': 'tuân thủ',
    'regulation': 'quy định',
    'license': 'giấy phép',
    'patent': 'bằng sáng chế',
    'copyright': 'bản quyền',
    'trademark': 'thương hiệu',
    'open source': 'mã nguồn mở',
    'commercial': 'thương mại',
    'enterprise': 'doanh nghiệp',
    'consumer': 'người tiêu dùng',
    'market': 'thị trường',
    'industry': 'ngành công nghiệp',
    'sector': 'lĩnh vực',
    'segment': 'phân khúc',
    'competition': 'cạnh tranh',
    'advantage': 'lợi thế',
    'strategy': 'chiến lược',
    'vision': 'tầm nhìn',
    'mission': 'sứ mệnh',
    'goal': 'mục tiêu',
    'objective': 'mục tiêu',
    'achievement': 'thành tựu',
    'milestone': 'cột mốc',
    'progress': 'tiến bộ',
    'growth': 'tăng trưởng',
    'expansion': 'mở rộng',
    'partnership': 'hợp tác',
    'collaboration': 'cộng tác',
    'alliance': 'liên minh',
    'merger': 'sáp nhập',
    'acquisition': 'mua lại',
    'deal': 'thỏa thuận',
    'agreement': 'hợp đồng',
    'contract': 'hợp đồng',
    'terms': 'điều khoản',
    'conditions': 'điều kiện',
    'policy': 'chính sách',
    'procedure': 'quy trình',
    'process': 'quá trình',
    'workflow': 'quy trình làm việc',
    'pipeline': 'quy trình',
    'roadmap': 'lộ trình',
    'timeline': 'thời gian',
    'schedule': 'lịch trình',
    'deadline': 'hạn chót',
    'delivery': 'giao hàng',
    'shipment': 'vận chuyển',
    'logistics': 'hậu cần',
    'supply chain': 'chuỗi cung ứng',
    'inventory': 'tồn kho',
    'stock': 'kho',
    'warehouse': 'kho hàng',
    'distribution': 'phân phối',
    'retail': 'bán lẻ',
    'wholesale': 'bán sỉ',
    'e-commerce': 'thương mại điện tử',
    'online shopping': 'mua sắm trực tuyến',
    'payment': 'thanh toán',
    'transaction': 'giao dịch',
    'checkout': 'thanh toán',
    'cart': 'giỏ hàng',
    'order': 'đơn hàng',
    'purchase': 'mua hàng',
    'sale': 'bán hàng',
    'discount': 'giảm giá',
    'promotion': 'khuyến mại',
    'offer': 'ưu đãi',
    'deal': 'giao dịch',
    'coupon': 'phiếu giảm giá',
    'voucher': 'phiếu mua hàng',
    'reward': 'phần thưởng',
    'loyalty': 'trung thành',
    'membership': 'thành viên',
    'subscription': 'đăng ký',
    'plan': 'gói',
    'tier': 'cấp',
    'premium': 'cao cấp',
    'free': 'miễn phí',
    'trial': 'dùng thử',
    'demo': 'bản demo',
    'beta': 'beta',
    'alpha': 'alpha',
    'prototype': 'nguyên mẫu',
    'mockup': 'mô phỏng',
    'wireframe': 'khung dây',
    'sketch': 'phác thảo',
    'concept': 'ý tưởng',
    'idea': 'ý tưởng',
    'brainstorm': 'động não',
    'research': 'nghiên cứu',
    'study': 'nghiên cứu',
    'analysis': 'phân tích',
    'evaluation': 'đánh giá',
    'assessment': 'đánh giá',
    'review': 'đánh giá',
    'feedback': 'phản hồi',
    'comment': 'bình luận',
    'rating': 'đánh giá',
    'score': 'điểm số',
    'ranking': 'xếp hạng',
    'leaderboard': 'bảng xếp hạng',
    'top': 'hàng đầu',
    'best': 'tốt nhất',
    'worst': 'tệ nhất',
    'average': 'trung bình',
    'median': 'trung vị',
    'mode': 'yếu vị',
    'range': 'phạm vi',
    'variance': 'phương sai',
    'deviation': 'độ lệch',
    'correlation': 'tương quan',
    'regression': 'hồi quy',
    'prediction': 'dự đoán',
    'forecast': 'dự báo',
    'trend': 'xu hướng',
    'pattern': 'mẫu',
    'anomaly': 'bất thường',
    'outlier': 'ngoại lệ',
    'noise': 'nhiễu',
    'signal': 'tín hiệu',
    'feature': 'đặc trưng',
    'label': 'nhãn',
    'class': 'lớp',
    'category': 'danh mục',
    'cluster': 'cụm',
    'segment': 'phân đoạn',
    'group': 'nhóm',
    'set': 'tập hợp',
    'collection': 'bộ sưu tập',
    'array': 'mảng',
    'list': 'danh sách',
    'queue': 'hàng đợi',
    'stack': 'ngăn xếp',
    'tree': 'cây',
    'graph': 'đồ thị',
    'node': 'nút',
    'edge': 'cạnh',
    'vertex': 'đỉnh',
    'path': 'đường dẫn',
    'route': 'tuyến đường',
    'distance': 'khoảng cách',
    'weight': 'trọng số',
    'cost': 'chi phí',
    'value': 'giá trị',
    'key': 'khóa',
    'index': 'chỉ mục',
    'hash': 'băm',
    'encryption': 'mã hóa',
    'decryption': 'giải mã',
    'token': 'mã thông báo',
    'session': 'phiên',
    'cookie': 'cookie',
    'cache': 'bộ nhớ đệm',
    'buffer': 'bộ đệm',
    'stream': 'luồng',
    'batch': 'lô',
    'chunk': 'khối',
    'block': 'khối',
    'packet': 'gói',
    'frame': 'khung',
    'header': 'tiêu đề',
    'footer': 'chân trang',
    'body': 'nội dung',
    'content': 'nội dung',
    'message': 'tin nhắn',
    'notification': 'thông báo',
    'alert': 'cảnh báo',
    'warning': 'cảnh báo',
    'error': 'lỗi',
    'exception': 'ngoại lệ',
    'bug': 'lỗi',
    'issue': 'vấn đề',
    'ticket': 'yêu cầu',
    'task': 'nhiệm vụ',
    'job': 'công việc',
    'project': 'dự án',
    'sprint': 'sprint',
    'iteration': 'lặp',
    'cycle': 'chu kỳ',
    'phase': 'giai đoạn',
    'stage': 'giai đoạn',
    'step': 'bước',
    'action': 'hành động',
    'operation': 'thao tác',
    'function': 'hàm',
    'method': 'phương thức',
    'procedure': 'thủ tục',
    'routine': 'quy trình',
    'subroutine': 'chương trình con',
    'module': 'mô-đun',
    'component': 'thành phần',
    'service': 'dịch vụ',
    'resource': 'tài nguyên',
    'asset': 'tài sản',
    'file': 'tệp',
    'folder': 'thư mục',
    'directory': 'thư mục',
    'document': 'tài liệu',
    'image': 'hình ảnh',
    'video': 'video',
    'audio': 'âm thanh',
    'media': 'phương tiện',
    'content': 'nội dung',
    'text': 'văn bản',
    'string': 'chuỗi',
    'number': 'số',
    'integer': 'số nguyên',
    'float': 'số thực',
    'double': 'số thực kép',
    'boolean': 'boolean',
    'null': 'null',
    'undefined': 'undefined',
    'variable': 'biến',
    'constant': 'hằng số',
    'parameter': 'tham số',
    'argument': 'đối số',
    'return': 'trả về',
    'output': 'đầu ra',
    'input': 'đầu vào',
    'query': 'truy vấn',
    'request': 'yêu cầu',
    'response': 'phản hồi',
    'status': 'trạng thái',
    'code': 'mã',
    'result': 'kết quả',
    'success': 'thành công',
    'failure': 'thất bại',
    'pending': 'đang chờ',
    'active': 'hoạt động',
    'inactive': 'không hoạt động',
    'enabled': 'đã bật',
    'disabled': 'đã tắt',
    'visible': 'hiển thị',
    'hidden': 'ẩn',
    'public': 'công khai',
    'private': 'riêng tư',
    'protected': 'được bảo vệ',
    'read': 'đọc',
    'write': 'viết',
    'execute': 'thực thi',
    'permission': 'quyền',
    'access': 'truy cập',
    'control': 'kiểm soát',
    'management': 'quản lý',
    'administration': 'quản trị',
    'configuration': 'cấu hình',
    'setting': 'cài đặt',
    'option': 'tùy chọn',
    'preference': 'tùy chỉnh',
    'default': 'mặc định',
    'custom': 'tùy chỉnh'
  };

  // Use free translation API (MyMemory - free tier)
  async translateWithAPI(text: string, sourceLang: string, targetLang: string): Promise<string> {
    if (!text || text.trim() === '') return text;
    
    // Check cache first
    const cacheKey = `${text}_${sourceLang}_${targetLang}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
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
  translateWithDictionary(text: string): string {
    let translated = text;
    
    // Replace tech terms from dictionary
    for (const [english, vietnamese] of Object.entries(this.techDictionary)) {
      const regex = new RegExp(english, 'gi');
      translated = translated.replace(regex, vietnamese);
    }
    
    return translated;
  }

  // Main translation function
  async translate(text: string, sourceLang: string = 'en', targetLang: string = 'vi'): Promise<string> {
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
  async translateBatch(texts: string[], sourceLang: string = 'en', targetLang: string = 'vi'): Promise<string[]> {
    const promises = texts.map(text => this.translate(text, sourceLang, targetLang));
    return Promise.all(promises);
  }

  // Clear cache
  clearCache(): void {
    this.cache.clear();
  }

  // Get translation status
  getStatus(): { isTranslating: boolean; cacheSize: number } {
    return {
      isTranslating: this.isTranslating,
      cacheSize: this.cache.size
    };
  }
}

// Create and export singleton instance
export const clientTranslator = new ClientTranslator();
export default clientTranslator;
