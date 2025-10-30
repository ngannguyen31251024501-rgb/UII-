import { Language } from '../App';

export interface Subject {
  id: string;
  name: string;
  materials: number;
  description?: string;
}

export interface Semester {
  id: number;
  title: string;
  label: string;
  subjects: Subject[];
}

export interface CourseStructure {
  [courseId: string]: {
    [semesterId: number]: {
      en: Semester;
      vi: Semester;
    };
  };
}

export const courseStructure: CourseStructure = {
  'welcome-k51': {
    1: {
      en: {
        id: 1,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 1',
        subjects: [
          { id: 'uii-intro', name: 'INTRODUCTION TO UII', materials: 8 },
          { id: 'innovation-basics', name: 'INNOVATION BASICS', materials: 10 },
          { id: 'design-thinking', name: 'DESIGN THINKING', materials: 12 },
          { id: 'entrepreneurship', name: 'ENTREPRENEURSHIP FUNDAMENTALS', materials: 9 },
          { id: 'digital-literacy', name: 'DIGITAL LITERACY', materials: 7 },
        ],
      },
      vi: {
        id: 1,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 1',
        subjects: [
          { id: 'uii-intro', name: 'GIỚI THIỆU VỀ UII', materials: 8 },
          { id: 'innovation-basics', name: 'CƠ BẢN VỀ ĐỔI MỚI', materials: 10 },
          { id: 'design-thinking', name: 'TƯ DUY THIẾT KẾ', materials: 12 },
          { id: 'entrepreneurship', name: 'CƠ BẢN VỀ KHỞI NGHIỆP', materials: 9 },
          { id: 'digital-literacy', name: 'KỸ NĂNG SỐ', materials: 7 },
        ],
      },
    },
    2: {
      en: {
        id: 2,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 2',
        subjects: [
          { id: 'project-management', name: 'PROJECT MANAGEMENT', materials: 11 },
          { id: 'collaboration-tools', name: 'COLLABORATION TOOLS', materials: 9 },
          { id: 'innovation-lab', name: 'INNOVATION LAB PRACTICE', materials: 15 },
          { id: 'presentation-skills', name: 'PRESENTATION SKILLS', materials: 8 },
        ],
      },
      vi: {
        id: 2,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 2',
        subjects: [
          { id: 'project-management', name: 'QUẢN LÝ DỰ ÁN', materials: 11 },
          { id: 'collaboration-tools', name: 'CÔNG CỤ CỘNG TÁC', materials: 9 },
          { id: 'innovation-lab', name: 'THỰC HÀNH PHÒNG LAB ĐỔI MỚI', materials: 15 },
          { id: 'presentation-skills', name: 'KỸ NĂNG THUYẾT TRÌNH', materials: 8 },
        ],
      },
    },
    3: {
      en: {
        id: 3,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 3',
        subjects: [
          { id: 'leadership', name: 'LEADERSHIP SKILLS', materials: 10 },
          { id: 'critical-thinking', name: 'CRITICAL THINKING', materials: 8 },
          { id: 'research-methods', name: 'RESEARCH METHODS', materials: 12 },
        ],
      },
      vi: {
        id: 3,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 3',
        subjects: [
          { id: 'leadership', name: 'KỸ NĂNG LÃNH ĐẠO', materials: 10 },
          { id: 'critical-thinking', name: 'TƯ DUY PHẢN BIỆN', materials: 8 },
          { id: 'research-methods', name: 'PHƯƠNG PHÁP NGHIÊN CỨU', materials: 12 },
        ],
      },
    },
    4: {
      en: {
        id: 4,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 4',
        subjects: [
          { id: 'networking', name: 'PROFESSIONAL NETWORKING', materials: 7 },
          { id: 'ethics', name: 'BUSINESS ETHICS', materials: 9 },
        ],
      },
      vi: {
        id: 4,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 4',
        subjects: [
          { id: 'networking', name: 'XÂY DỰNG MẠNG LƯỚI CHUYÊN MÔN', materials: 7 },
          { id: 'ethics', name: 'ĐẠO ĐỨC KINH DOANH', materials: 9 },
        ],
      },
    },
    5: {
      en: {
        id: 5,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 5',
        subjects: [
          { id: 'capstone-prep', name: 'CAPSTONE PROJECT PREPARATION', materials: 11 },
          { id: 'industry-trends', name: 'INDUSTRY TRENDS', materials: 8 },
        ],
      },
      vi: {
        id: 5,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 5',
        subjects: [
          { id: 'capstone-prep', name: 'CHUẨN BỊ DỰ ÁN TỐT NGHIỆP', materials: 11 },
          { id: 'industry-trends', name: 'XU HƯỚNG NGÀNH', materials: 8 },
        ],
      },
    },
    6: {
      en: {
        id: 6,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 6',
        subjects: [
          { id: 'internship', name: 'INTERNSHIP & PRACTICE', materials: 6 },
          { id: 'career-dev', name: 'CAREER DEVELOPMENT', materials: 7 },
        ],
      },
      vi: {
        id: 6,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 6',
        subjects: [
          { id: 'internship', name: 'THỰC TẬP & THỰC HÀNH', materials: 6 },
          { id: 'career-dev', name: 'PHÁT TRIỂN NGHỀ NGHIỆP', materials: 7 },
        ],
      },
    },
    7: {
      en: {
        id: 7,
        title: 'Welcome Onboard K51',
        label: 'SEMESTER 7',
        subjects: [
          { id: 'capstone', name: 'CAPSTONE PROJECT', materials: 15 },
        ],
      },
      vi: {
        id: 7,
        title: 'Chào mừng khóa học K51',
        label: 'HỌC KÌ 7',
        subjects: [
          { id: 'capstone', name: 'DỰ ÁN TỐT NGHIỆP', materials: 15 },
        ],
      },
    },
    0: {
      en: {
        id: 0,
        title: 'Welcome Onboard K51',
        label: 'EXTERNAL DOCUMENTS',
        subjects: [
          { id: 'ext-resources', name: 'EXTERNAL RESOURCES', materials: 20 },
        ],
      },
      vi: {
        id: 0,
        title: 'Chào mừng khóa học K51',
        label: 'TÀI LIỆU BÊN NGOÀI',
        subjects: [
          { id: 'ext-resources', name: 'TÀI LIỆU BÊN NGOÀI', materials: 20 },
        ],
      },
    },
  },
  'welcome-fintech': {
    1: {
      en: {
        id: 1,
        title: 'Financial Technology',
        label: 'SEMESTER 1',
        subjects: [
          { id: 'intro-psychology', name: 'INTRODUCTION TO PSYCHOLOGY', materials: 1 },
          { id: 'microeconomics', name: 'MICROECONOMICS', materials: 12 },
          { id: 'general-english', name: 'GENERAL ENGLISH', materials: 10 },
          { id: 'ho-chi-minh', name: 'HO CHI MINH IDEOLOGY', materials: 8 },
          { id: 'applied-math', name: 'APPLIED MATHEMATICS', materials: 14 },
          { id: 'applied-statistics', name: 'APPLIED STATISTICS', materials: 11 },
        ],
      },
      vi: {
        id: 1,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 1',
        subjects: [
          { id: 'intro-psychology', name: 'NHẬP MÔN TÂM LÝ HỌC', materials: 1 },
          { id: 'microeconomics', name: 'KINH TẾ VI MÔ', materials: 12 },
          { id: 'general-english', name: 'TIẾNG ANH TỔNG QUÁT', materials: 10 },
          { id: 'ho-chi-minh', name: 'TƯ TƯỞNG HỒ CHÍ MINH', materials: 8 },
          { id: 'applied-math', name: 'TOÁN ỨNG DỤNG', materials: 14 },
          { id: 'applied-statistics', name: 'THỐNG KÊ ỨNG DỤNG', materials: 11 },
        ],
      },
    },
    2: {
      en: {
        id: 2,
        title: 'Financial Technology',
        label: 'SEMESTER 2',
        subjects: [
          { id: 'blockchain-basics', name: 'BLOCKCHAIN FUNDAMENTALS', materials: 16 },
          { id: 'fintech-innovation', name: 'FINTECH INNOVATION', materials: 13 },
          { id: 'digital-banking', name: 'DIGITAL BANKING', materials: 11 },
          { id: 'payment-systems', name: 'PAYMENT SYSTEMS', materials: 10 },
          { id: 'financial-modeling', name: 'FINANCIAL MODELING', materials: 14 },
        ],
      },
      vi: {
        id: 2,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 2',
        subjects: [
          { id: 'blockchain-basics', name: 'CƠ BẢN VỀ BLOCKCHAIN', materials: 16 },
          { id: 'fintech-innovation', name: 'ĐỔI MỚI FINTECH', materials: 13 },
          { id: 'digital-banking', name: 'NGÂN HÀNG SỐ', materials: 11 },
          { id: 'payment-systems', name: 'HỆ THỐNG THANH TOÁN', materials: 10 },
          { id: 'financial-modeling', name: 'MÔ HÌNH TÀI CHÍNH', materials: 14 },
        ],
      },
    },
    3: {
      en: {
        id: 3,
        title: 'Financial Technology',
        label: 'SEMESTER 3',
        subjects: [
          { id: 'ai-finance', name: 'AI IN FINANCE', materials: 15 },
          { id: 'machine-learning', name: 'MACHINE LEARNING FOR FINANCE', materials: 17 },
          { id: 'risk-management', name: 'RISK MANAGEMENT', materials: 12 },
          { id: 'crypto-assets', name: 'CRYPTOCURRENCY & DIGITAL ASSETS', materials: 14 },
        ],
      },
      vi: {
        id: 3,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 3',
        subjects: [
          { id: 'ai-finance', name: 'AI TRONG TÀI CHÍNH', materials: 15 },
          { id: 'machine-learning', name: 'HỌC MÁY CHO TÀI CHÍNH', materials: 17 },
          { id: 'risk-management', name: 'QUẢN TRỊ RỦI RO', materials: 12 },
          { id: 'crypto-assets', name: 'TIỀN ĐIỆN TỬ & TÀI SẢN SỐ', materials: 14 },
        ],
      },
    },
    4: {
      en: {
        id: 4,
        title: 'Financial Technology',
        label: 'SEMESTER 4',
        subjects: [
          { id: 'regtech', name: 'REGULATORY TECHNOLOGY (REGTECH)', materials: 13 },
          { id: 'insurtech', name: 'INSURANCE TECHNOLOGY (INSURTECH)', materials: 11 },
          { id: 'open-banking', name: 'OPEN BANKING & APIS', materials: 12 },
        ],
      },
      vi: {
        id: 4,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 4',
        subjects: [
          { id: 'regtech', name: 'CÔNG NGHỆ QUẢN LÝ (REGTECH)', materials: 13 },
          { id: 'insurtech', name: 'CÔNG NGHỆ BẢO HIỂM (INSURTECH)', materials: 11 },
          { id: 'open-banking', name: 'NGÂN HÀNG MỞ & APIS', materials: 12 },
        ],
      },
    },
    5: {
      en: {
        id: 5,
        title: 'Financial Technology',
        label: 'SEMESTER 5',
        subjects: [
          { id: 'defi', name: 'DECENTRALIZED FINANCE (DEFI)', materials: 16 },
          { id: 'nft', name: 'NFT & DIGITAL COLLECTIBLES', materials: 10 },
          { id: 'smart-contracts', name: 'SMART CONTRACTS', materials: 14 },
        ],
      },
      vi: {
        id: 5,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 5',
        subjects: [
          { id: 'defi', name: 'TÀI CHÍNH PHI TẬP TRUNG (DEFI)', materials: 16 },
          { id: 'nft', name: 'NFT & SƯU TẬP SỐ', materials: 10 },
          { id: 'smart-contracts', name: 'HỢP ĐỒNG THÔNG MINH', materials: 14 },
        ],
      },
    },
    6: {
      en: {
        id: 6,
        title: 'Financial Technology',
        label: 'SEMESTER 6',
        subjects: [
          { id: 'fintech-startups', name: 'FINTECH STARTUPS & VENTURES', materials: 12 },
          { id: 'financial-analytics', name: 'FINANCIAL ANALYTICS', materials: 15 },
        ],
      },
      vi: {
        id: 6,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 6',
        subjects: [
          { id: 'fintech-startups', name: 'KHỞI NGHIỆP FINTECH', materials: 12 },
          { id: 'financial-analytics', name: 'PHÂN TÍCH TÀI CHÍNH', materials: 15 },
        ],
      },
    },
    7: {
      en: {
        id: 7,
        title: 'Financial Technology',
        label: 'SEMESTER 7',
        subjects: [
          { id: 'fintech-capstone', name: 'FINTECH CAPSTONE PROJECT', materials: 18 },
        ],
      },
      vi: {
        id: 7,
        title: 'Công nghệ tài chính',
        label: 'HỌC KÌ 7',
        subjects: [
          { id: 'fintech-capstone', name: 'DỰ ÁN TỐT NGHIỆP FINTECH', materials: 18 },
        ],
      },
    },
    0: {
      en: {
        id: 0,
        title: 'Financial Technology',
        label: 'EXTERNAL DOCUMENTS',
        subjects: [
          { id: 'fintech-ext', name: 'FINTECH EXTERNAL RESOURCES', materials: 25 },
        ],
      },
      vi: {
        id: 0,
        title: 'Công nghệ tài chính',
        label: 'TÀI LIỆU BÊN NGOÀI',
        subjects: [
          { id: 'fintech-ext', name: 'TÀI LIỆU FINTECH BÊN NGOÀI', materials: 25 },
        ],
      },
    },
  },
  'welcome-tech-inno': {
    1: {
      en: {
        id: 1,
        title: 'Technology and Innovation',
        label: 'SEMESTER 1',
        subjects: [
          { id: 'intro-psychology', name: 'INTRODUCTION TO PSYCHOLOGY', materials: 1 },
          { id: 'microeconomics', name: 'MICROECONOMICS', materials: 12 },
          { id: 'general-english', name: 'GENERAL ENGLISH', materials: 10 },
          { id: 'ho-chi-minh', name: 'HO CHI MINH IDEOLOGY', materials: 8 },
          { id: 'applied-math', name: 'APPLIED MATHEMATICS', materials: 14 },
          { id: 'applied-statistics', name: 'APPLIED STATISTICS', materials: 11 },
        ],
      },
      vi: {
        id: 1,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 1',
        subjects: [
          { id: 'intro-psychology', name: 'NHẬP MÔN TÂM LÝ HỌC', materials: 1 },
          { id: 'microeconomics', name: 'KINH TẾ VI MÔ', materials: 12 },
          { id: 'general-english', name: 'TIẾNG ANH TỔNG QUÁT', materials: 10 },
          { id: 'ho-chi-minh', name: 'TƯ TƯỞNG HỒ CHÍ MINH', materials: 8 },
          { id: 'applied-math', name: 'TOÁN ỨNG DỤNG', materials: 14 },
          { id: 'applied-statistics', name: 'THỐNG KÊ ỨNG DỤNG', materials: 11 },
        ],
      },
    },
    2: {
      en: {
        id: 2,
        title: 'Technology and Innovation',
        label: 'SEMESTER 2',
        subjects: [
          { id: 'ai-fundamentals', name: 'AI FUNDAMENTALS', materials: 16 },
          { id: 'iot-systems', name: 'IOT SYSTEMS', materials: 13 },
          { id: 'data-science', name: 'DATA SCIENCE', materials: 15 },
          { id: 'cloud-computing', name: 'CLOUD COMPUTING', materials: 12 },
          { id: 'innovation-management', name: 'INNOVATION MANAGEMENT', materials: 10 },
        ],
      },
      vi: {
        id: 2,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 2',
        subjects: [
          { id: 'ai-fundamentals', name: 'CƠ BẢN VỀ AI', materials: 16 },
          { id: 'iot-systems', name: 'HỆ THỐNG IOT', materials: 13 },
          { id: 'data-science', name: 'KHOA HỌC DỮ LIỆU', materials: 15 },
          { id: 'cloud-computing', name: 'ĐIỆN TOÁN ĐÁM MÂY', materials: 12 },
          { id: 'innovation-management', name: 'QUẢN TRỊ ĐỔI MỚI', materials: 10 },
        ],
      },
    },
    3: {
      en: {
        id: 3,
        title: 'Technology and Innovation',
        label: 'SEMESTER 3',
        subjects: [
          { id: 'vr-ar', name: 'VR/AR TECHNOLOGIES', materials: 14 },
          { id: 'big-data', name: 'BIG DATA ANALYTICS', materials: 16 },
          { id: 'smart-cities', name: 'SMART CITIES & IOT', materials: 11 },
          { id: 'sustainability', name: 'SUSTAINABLE INNOVATION', materials: 13 },
        ],
      },
      vi: {
        id: 3,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 3',
        subjects: [
          { id: 'vr-ar', name: 'CÔNG NGHỆ VR/AR', materials: 14 },
          { id: 'big-data', name: 'PHÂN TÍCH DỮ LIỆU LỚN', materials: 16 },
          { id: 'smart-cities', name: 'THÀNH PHỐ THÔNG MINH & IOT', materials: 11 },
          { id: 'sustainability', name: 'ĐỔI MỚI BỀN VỮNG', materials: 13 },
        ],
      },
    },
    4: {
      en: {
        id: 4,
        title: 'Technology and Innovation',
        label: 'SEMESTER 4',
        subjects: [
          { id: 'robotics', name: 'ROBOTICS & AUTOMATION', materials: 14 },
          { id: 'cybersecurity', name: 'CYBERSECURITY', materials: 16 },
          { id: 'quantum-computing', name: 'QUANTUM COMPUTING BASICS', materials: 10 },
        ],
      },
      vi: {
        id: 4,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 4',
        subjects: [
          { id: 'robotics', name: 'ROBOT & TỰ ĐỘNG HÓA', materials: 14 },
          { id: 'cybersecurity', name: 'AN NINH MẠNG', materials: 16 },
          { id: 'quantum-computing', name: 'CƠ BẢN VỀ ĐIỆN TOÁN LƯỢNG TỬ', materials: 10 },
        ],
      },
    },
    5: {
      en: {
        id: 5,
        title: 'Technology and Innovation',
        label: 'SEMESTER 5',
        subjects: [
          { id: 'edge-computing', name: 'EDGE COMPUTING', materials: 12 },
          { id: '5g-networks', name: '5G & NEXT-GEN NETWORKS', materials: 11 },
          { id: 'green-tech', name: 'GREEN TECHNOLOGY', materials: 13 },
        ],
      },
      vi: {
        id: 5,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 5',
        subjects: [
          { id: 'edge-computing', name: 'ĐIỆN TOÁN BIÊN', materials: 12 },
          { id: '5g-networks', name: '5G & MẠNG THẾ HỆ MỚI', materials: 11 },
          { id: 'green-tech', name: 'CÔNG NGHỆ XANH', materials: 13 },
        ],
      },
    },
    6: {
      en: {
        id: 6,
        title: 'Technology and Innovation',
        label: 'SEMESTER 6',
        subjects: [
          { id: 'tech-entrepreneurship', name: 'TECH ENTREPRENEURSHIP', materials: 14 },
          { id: 'product-design', name: 'PRODUCT DESIGN & UX', materials: 13 },
        ],
      },
      vi: {
        id: 6,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 6',
        subjects: [
          { id: 'tech-entrepreneurship', name: 'KHỞI NGHIỆP CÔNG NGHỆ', materials: 14 },
          { id: 'product-design', name: 'THIẾT KẾ SẢN PHẨM & UX', materials: 13 },
        ],
      },
    },
    7: {
      en: {
        id: 7,
        title: 'Technology and Innovation',
        label: 'SEMESTER 7',
        subjects: [
          { id: 'tech-capstone', name: 'TECH INNOVATION CAPSTONE', materials: 20 },
        ],
      },
      vi: {
        id: 7,
        title: 'Công nghệ và Đổi mới',
        label: 'HỌC KÌ 7',
        subjects: [
          { id: 'tech-capstone', name: 'DỰ ÁN ĐỔI MỚI CÔNG NGHỆ', materials: 20 },
        ],
      },
    },
    0: {
      en: {
        id: 0,
        title: 'Technology and Innovation',
        label: 'EXTERNAL DOCUMENTS',
        subjects: [
          { id: 'tech-ext', name: 'TECH INNOVATION EXTERNAL RESOURCES', materials: 30 },
        ],
      },
      vi: {
        id: 0,
        title: 'Công nghệ và Đổi mới',
        label: 'TÀI LIỆU BÊN NGOÀI',
        subjects: [
          { id: 'tech-ext', name: 'TÀI LIỆU CÔNG NGHỆ BÊN NGOÀI', materials: 30 },
        ],
      },
    },
  },
};

export const getSemesterData = (courseId: string, semesterId: number, language: Language) => {
  return courseStructure[courseId]?.[semesterId]?.[language];
};

export const getAvailableSemesters = (courseId: string): number[] => {
  const semesters = courseStructure[courseId];
  if (!semesters) return [];
  return Object.keys(semesters).map(Number).sort((a, b) => a - b);
};
