// =============================================================================
// === Mock News Data for Local Development ===
// =============================================================================
// This file provides sample tech news data for testing the TechNewsPageNew
// component in local development when the serverless API is not available.
// =============================================================================

export interface NewsArticle {
  id: string;
  title: string;
  titleVi?: string;
  description: string;
  descriptionVi?: string;
  summary: string;
  summaryVi?: string;
  source: string;
  sourceType: 'domestic' | 'international';
  category: string;
  url: string;
  publishedDate: Date;
  imageUrl?: string;
  trending: boolean;
}

export const mockNewsArticles: NewsArticle[] = [
  {
    id: 'mock-1',
    title: 'OpenAI Announces GPT-5 with Revolutionary Multimodal Capabilities',
    titleVi: 'OpenAI Công Bố GPT-5 với Khả Năng Đa Phương Thức Cách Mạng',
    description: 'OpenAI has unveiled GPT-5, the latest iteration of its large language model, featuring groundbreaking multimodal capabilities that allow it to process and generate text, images, audio, and video simultaneously.',
    descriptionVi: 'OpenAI đã công bố GPT-5, phiên bản mới nhất của mô hình ngôn ngữ lớn, với khả năng đa phương thức đột phá cho phép xử lý và tạo văn bản, hình ảnh, âm thanh và video đồng thời.',
    summary: 'OpenAI has announced GPT-5, marking a significant leap in artificial intelligence capabilities. The new model features advanced multimodal processing, allowing seamless integration of text, images, audio, and video.',
    summaryVi: 'OpenAI đã công bố GPT-5, đánh dấu bước nhảy vọt đáng kể trong khả năng trí tuệ nhân tạo.',
    source: 'TechCrunch',
    sourceType: 'international',
    category: 'ai',
    url: 'https://techcrunch.com',
    publishedDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
    trending: true
  },
  {
    id: 'mock-2',
    title: 'Apple Unveils iPhone 16 Pro with Advanced AI Camera System',
    titleVi: 'Apple Ra Mắt iPhone 16 Pro với Hệ Thống Camera AI Tiên Tiến',
    description: 'Apple introduces the iPhone 16 Pro featuring an AI-powered camera system that can recognize and enhance scenes in real-time, revolutionizing mobile photography.',
    descriptionVi: 'Apple giới thiệu iPhone 16 Pro với hệ thống camera hỗ trợ AI có thể nhận diện và nâng cao cảnh trong thời gian thực.',
    summary: 'Apple has launched the iPhone 16 Pro with breakthrough AI camera technology that delivers professional-quality photos effortlessly.',
    summaryVi: 'Apple đã ra mắt iPhone 16 Pro với công nghệ camera AI đột phá.',
    source: 'The Verge',
    sourceType: 'international',
    category: 'mobile',
    url: 'https://theverge.com',
    publishedDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
    trending: true
  },
  {
    id: 'mock-3',
    title: 'Vietnam Tech Startup Raises $50M in Series B Funding',
    titleVi: 'Startup Công Nghệ Việt Nam Huy Động 50 Triệu USD Vòng Series B',
    description: 'A Vietnamese fintech startup has successfully raised $50 million in Series B funding led by major international investors.',
    descriptionVi: 'Một startup fintech Việt Nam đã huy động thành công 50 triệu USD trong vòng gọi vốn Series B.',
    summary: 'Vietnamese fintech startup secures major funding to expand across Southeast Asia.',
    summaryVi: 'Startup fintech Việt Nam đảm bảo nguồn vốn lớn để mở rộng khắp Đông Nam Á.',
    source: 'VNExpress Tech',
    sourceType: 'domestic',
    category: 'startups',
    url: 'https://vnexpress.net',
    publishedDate: new Date(Date.now() - 8 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-4',
    title: 'Google Launches Gemini Ultra 2.0 with PhD-Level Reasoning',
    titleVi: 'Google Ra Mắt Gemini Ultra 2.0 với Khả Năng Suy Luận Cấp Tiến Sĩ',
    description: 'Google DeepMind introduces Gemini Ultra 2.0, demonstrating reasoning capabilities comparable to PhD-level experts across multiple scientific domains.',
    descriptionVi: 'Google DeepMind giới thiệu Gemini Ultra 2.0, thể hiện khả năng suy luận tương đương chuyên gia cấp tiến sĩ.',
    summary: 'Google DeepMind has launched Gemini Ultra 2.0, showcasing unprecedented AI reasoning capabilities.',
    summaryVi: 'Google DeepMind đã ra mắt Gemini Ultra 2.0, thể hiện khả năng suy luận AI chưa từng có.',
    source: 'Engadget',
    sourceType: 'international',
    category: 'ai',
    url: 'https://engadget.com',
    publishedDate: new Date(Date.now() - 12 * 60 * 60 * 1000),
    trending: true
  },
  {
    id: 'mock-5',
    title: 'Blockchain Technology Revolutionizes Supply Chain Management',
    titleVi: 'Công Nghệ Blockchain Cách Mạng Hóa Quản Lý Chuỗi Cung Ứng',
    description: 'Major logistics companies adopt blockchain for transparent tracking and verification of goods across global supply chains.',
    descriptionVi: 'Các công ty logistics lớn áp dụng blockchain để theo dõi và xác minh hàng hóa minh bạch.',
    summary: 'Blockchain technology is transforming how companies track and verify products in supply chains.',
    summaryVi: 'Công nghệ Blockchain đang biến đổi cách các công ty theo dõi và xác minh sản phẩm.',
    source: 'Wired',
    sourceType: 'international',
    category: 'software',
    url: 'https://wired.com',
    publishedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-6',
    title: 'Samsung Galaxy S25 Features Revolutionary Foldable Display',
    titleVi: 'Samsung Galaxy S25 Có Màn Hình Gập Cách Mạng',
    description: 'Samsung unveils the Galaxy S25 with an innovative tri-fold display design that transforms from phone to tablet to laptop.',
    descriptionVi: 'Samsung ra mắt Galaxy S25 với thiết kế màn hình gập ba cách tân.',
    summary: 'Samsung introduces groundbreaking tri-fold smartphone technology.',
    summaryVi: 'Samsung giới thiệu công nghệ smartphone gập ba đột phá.',
    source: 'Engadget',
    sourceType: 'international',
    category: 'mobile',
    url: 'https://engadget.com',
    publishedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    trending: true
  },
  {
    id: 'mock-7',
    title: 'Microsoft Copilot AI Assistant Reaches 1 Million Users',
    titleVi: 'Trợ Lý AI Microsoft Copilot Đạt 1 Triệu Người Dùng',
    description: 'Microsoft announces that its AI-powered Copilot assistant has surpassed 1 million active users across enterprise customers.',
    descriptionVi: 'Microsoft thông báo trợ lý Copilot hỗ trợ AI đã vượt qua 1 triệu người dùng hoạt động.',
    summary: 'Microsoft Copilot hits major milestone with rapid enterprise adoption.',
    summaryVi: 'Microsoft Copilot đạt cột mốc lớn với việc áp dụng doanh nghiệp nhanh chóng.',
    source: 'TechCrunch',
    sourceType: 'international',
    category: 'software',
    url: 'https://techcrunch.com',
    publishedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-8',
    title: 'Tesla Unveils New Robotaxi with Full Autonomous Driving',
    titleVi: 'Tesla Ra Mắt Robotaxi Mới với Khả Năng Tự Lái Hoàn Toàn',
    description: 'Tesla presents its purpose-built robotaxi vehicle featuring Level 5 autonomous driving capabilities.',
    descriptionVi: 'Tesla trình bày xe robotaxi được xây dựng chuyên dụng với khả năng tự lái cấp 5.',
    summary: 'Tesla enters autonomous taxi market with new purpose-built vehicle.',
    summaryVi: 'Tesla tham gia thị trường taxi tự lái với phương tiện xây dựng chuyên dụng mới.',
    source: 'The Verge',
    sourceType: 'international',
    category: 'gadgets',
    url: 'https://theverge.com',
    publishedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    trending: true
  },
  {
    id: 'mock-9',
    title: 'VinFast Expands Electric Vehicle Production to Meet Demand',
    titleVi: 'VinFast Mở Rộng Sản Xuất Xe Điện Đáp Ứng Nhu Cầu',
    description: 'Vietnamese automaker VinFast announces expansion of manufacturing capacity as EV orders surge globally.',
    descriptionVi: 'Nhà sản xuất ô tô Việt Nam VinFast thông báo mở rộng công suất sản xuất khi đơn đặt hàng EV tăng vọt.',
    summary: 'VinFast scales production to meet growing global EV demand.',
    summaryVi: 'VinFast tăng quy mô sản xuất để đáp ứng nhu cầu EV toàn cầu đang tăng.',
    source: 'VNExpress Tech',
    sourceType: 'domestic',
    category: 'gadgets',
    url: 'https://vnexpress.net',
    publishedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-10',
    title: 'Meta Launches New VR Headset with Eye Tracking',
    titleVi: 'Meta Ra Mắt Kính VR Mới với Tính Năng Theo Dõi Mắt',
    description: 'Meta introduces Quest 4 with advanced eye tracking technology and improved resolution for immersive experiences.',
    descriptionVi: 'Meta giới thiệu Quest 4 với công nghệ theo dõi mắt tiên tiến và độ phân giải được cải thiện.',
    summary: 'Meta Quest 4 brings enhanced VR experience with eye tracking.',
    summaryVi: 'Meta Quest 4 mang đến trải nghiệm VR nâng cao với theo dõi mắt.',
    source: 'Engadget',
    sourceType: 'international',
    category: 'gadgets',
    url: 'https://engadget.com',
    publishedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-11',
    title: 'GitHub Copilot X: AI Pair Programming Gets Major Upgrade',
    titleVi: 'GitHub Copilot X: Lập Trình Cặp AI Được Nâng Cấp Lớn',
    description: 'GitHub announces Copilot X with GPT-4 integration, offering voice commands and enhanced code generation.',
    descriptionVi: 'GitHub thông báo Copilot X với tích hợp GPT-4, cung cấp lệnh giọng nói và tạo mã nâng cao.',
    summary: 'GitHub enhances developer experience with AI-powered coding assistant.',
    summaryVi: 'GitHub nâng cao trải nghiệm lập trình viên với trợ lý mã hóa AI.',
    source: 'TechCrunch',
    sourceType: 'international',
    category: 'software',
    url: 'https://techcrunch.com',
    publishedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    trending: false
  },
  {
    id: 'mock-12',
    title: 'Hanoi Tech Hub Attracts $200M Investment from Global VCs',
    titleVi: 'Trung Tâm Công Nghệ Hà Nội Thu Hút 200 Triệu USD từ VC Toàn Cầu',
    description: 'Major venture capital firms commit $200 million to support Vietnam growing tech ecosystem.',
    descriptionVi: 'Các công ty đầu tư mạo hiểm lớn cam kết 200 triệu USD để hỗ trợ hệ sinh thái công nghệ Việt Nam.',
    summary: 'Vietnam tech ecosystem sees major VC investment influx.',
    summaryVi: 'Hệ sinh thái công nghệ Việt Nam chứng kiến dòng vốn đầu tư VC lớn.',
    source: 'VnReview',
    sourceType: 'domestic',
    category: 'startups',
    url: 'https://vnreview.vn',
    publishedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    trending: true
  }
];

/**
 * Get mock news data in API response format
 */
export function getMockNewsData() {
  return {
    success: true,
    articles: mockNewsArticles,
    totalArticles: mockNewsArticles.length,
    sources: 6, // Mock sources: TechCrunch, The Verge, Engadget, VNExpress, VnReview, Wired
    hotTopics: ['AI', 'iPhone', 'Blockchain', 'Startup', 'VR'],
    lastUpdated: new Date(),
    cacheAge: 0,
    usingMockData: true
  };
}
