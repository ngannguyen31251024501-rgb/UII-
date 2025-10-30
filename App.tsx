import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Programs } from './components/Programs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MyCourse } from './components/MyCourse';
import { Sharing, Document } from './components/Sharing';
import { DocumentViewer } from './components/DocumentViewer';
import { CourseSummary } from './components/CourseSummary';
import { CourseDetail } from './components/CourseDetail';
import { SemesterDetail } from './components/SemesterDetail';
import { DocumentDetail } from './components/DocumentDetail';
import { FavoritesLibrary } from './components/FavoritesLibrary';
import { MyPoints } from './components/MyPoints';
import { PointSystemFullGuide } from './components/PointSystemFullGuide';
import DocumentSearch from './components/DocumentSearch';
import { AboutPage } from './components/AboutPage';
import { SocialValidationModal } from './components/SocialValidationModal';
import { SpotlightContributor } from './components/WeeklySpotlight';
import { LeaderboardEntry } from './components/CompactLeaderboard';
import { Leaderboard, LeaderboardEntry as FullLeaderboardEntry } from './components/Leaderboard';
import { ContributorProfile, Badge, AvatarFrame, ContributorStats, UserDocument } from './components/ContributorProfile';
import { RestrictedCourse } from './components/RestrictedCourse';
import { TechNewsPage } from './components/TechNewsPage';
import { TechNewsPageNew } from './components/TechNewsPageNew';
import { getCourses } from './data/courses';
import { Button } from './components/ui/button';
import { Toaster } from 'sonner@2.0.3';
import { toast } from 'sonner@2.0.3';

export type Language = 'en' | 'vi';
export type Theme = 'light' | 'dark';

export interface PointTransaction {
  id: string;
  type: 'earn' | 'spend';
  amount: number;
  description: string;
  date: Date;
}

export interface DocumentBookmark {
  id: string;
  documentId: string;
  pageNumber?: number;
  note?: string;
  createdAt: Date;
}

// Sample spotlight contributors
const sampleSpotlightContributors: SpotlightContributor[] = [
  {
    id: 'user-1',
    name: 'Trần Minh Anh',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    quote: 'Chia sẻ kiến thức không chỉ là tải tài liệu lên—đó là tạo ra hiệu ứng lan tỏa giúp cả cộng đồng thành công.',
    weeklyViews: 2847,
    studentsHelped: 342,
    learningPoints: 1245,
  },
  {
    id: 'user-2',
    name: 'Lê Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    quote: 'Mỗi tài liệu tôi chia s���� là cơ hội cứu ai đó khỏi deadline. Cảm giác đó thật tuyệt!',
    weeklyViews: 1923,
    studentsHelped: 278,
    learningPoints: 850,
  },
  {
    id: 'user-3',
    name: 'Phạm Thùy Linh',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    quote: 'Những lời cảm ơn tôi nhận được nhắc nhở tôi tại sao cộng đồng này đặc biệt. Chúng ta cùng nhau!',
    weeklyViews: 1654,
    studentsHelped: 215,
    learningPoints: 620,
  },
];

// Sample leaderboard entries
const sampleLeaderboardEntries: LeaderboardEntry[] = [
  {
    id: 'user-1',
    name: 'Ngân Nguyễn Thị Kim',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    learningPoints: 1245,
    statusPoints: 235,
    statusLevel: 5,
    statusLevelTitle: 'Legend / Huyền thoại',
    studentsHelped: 342,
    title: 'Scholar',
    badge: '🏛️ Knowledge Architect',
  },
  {
    id: 'user-2',
    name: 'Lê Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    learningPoints: 850,
    statusPoints: 198,
    statusLevel: 5,
    statusLevelTitle: 'Master / Bậc thầy',
    studentsHelped: 278,
    title: 'Mentor',
    badge: '⏰ Deadline Savior',
  },
  {
    id: 'user-3',
    name: 'Phạm Thùy Linh',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    learningPoints: 620,
    statusPoints: 156,
    statusLevel: 4,
    statusLevelTitle: 'Master / Bậc thầy',
    studentsHelped: 215,
    title: 'Helper',
    badge: '🏆 Community Champion',
  },
  {
    id: 'user-4',
    name: 'Trần Quốc Bảo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    learningPoints: 380,
    statusPoints: 89,
    statusLevel: 3,
    statusLevelTitle: 'Expert / Chuyên gia',
    studentsHelped: 198,
    title: 'Contributor',
    badge: '📚 Archivist',
  },
  {
    id: 'user-5',
    name: 'Võ Thu Hà',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    learningPoints: 240,
    statusPoints: 67,
    statusLevel: 3,
    statusLevelTitle: 'Contributor / Người đóng góp',
    studentsHelped: 167,
    title: 'Rising Star',
    badge: '🎓 Study Guide',
  },
  {
    id: 'user-6',
    name: 'Nguyễn Minh Tuấn',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    learningPoints: 195,
    statusPoints: 52,
    statusLevel: 2,
    statusLevelTitle: 'Active Contributor / Người đóng góp tích cực',
    studentsHelped: 142,
    title: 'Supporter',
    badge: '💡 Insight Provider',
  },
  {
    id: 'user-7',
    name: 'Hoàng Thị Mai',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    learningPoints: 175,
    statusPoints: 48,
    statusLevel: 2,
    statusLevelTitle: 'Active Contributor / Người đóng góp tích cực',
    studentsHelped: 128,
    title: 'Helper',
    badge: '📖 Knowledge Sharer',
  },
  {
    id: 'user-8',
    name: 'Đặng Văn Khoa',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    learningPoints: 150,
    statusPoints: 41,
    statusLevel: 2,
    statusLevelTitle: 'Active Contributor / Người đóng góp tích cực',
    studentsHelped: 105,
    title: 'Contributor',
    badge: '🌟 Emerging Star',
  },
];

// Initial sample documents
const initialDocuments: Document[] = [
  {
    id: 'doc-1',
    title: 'Tieu_luan_TI0001_Phan_tich_phep_bien_chung_duy_vat',
    thumbnail: 'https://images.unsplash.com/photo-1676312389476-fe01e238b422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwZG9jdW1lbnQlMjBwYXBlcnxlbnwxfHx8fDE3NjEyNTY5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Nguyễn Phạm Đức',
    source: 'Personal notes',
    uploadDate: new Date('2024-10-15'),
    metadata: {
      domain: 'Technology & Innovation',
      field: 'Philosophy & Systems Thinking',
      researchStyle: 'Theoretical',
      academicType: 'Student reference material',
    },
    thankYouCount: 24,
    rating: {
      averageRating: 4.3,
      totalRatings: 19,
      distribution: { 1: 0, 2: 1, 3: 4, 4: 7, 5: 7 },
      reviews: [
        {
          id: 'rev-doc1-1',
          userId: 'user-12',
          userName: 'Lê Thị Hoa',
          rating: 5,
          comment: 'Tiểu luận rất sâu sắc và có tư duy logic tốt. Phân tích phép biện chứng duy vật một cách rõ ràng, giúp mình hiểu bản chất triết học hơn.',
          date: new Date('2024-10-17'),
          helpful: 9,
        },
        {
          id: 'rev-doc1-2',
          userId: 'user-13',
          userName: 'Nguyễn Văn Hải',
          rating: 4,
          comment: 'Good theoretical analysis. Some parts could be simplified for better understanding, but overall a solid reference material for philosophy students.',
          date: new Date('2024-10-19'),
          helpful: 5,
        },
      ],
    },
  },
  {
    id: 'doc-2',
    title: 'De_tai_du_an_Phat_trien_loi_song_xanh_lop_TIP0001_Nhom_6',
    thumbnail: 'https://images.unsplash.com/photo-1721244654394-36a7bc2da288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwYmx1ZXByaW50fGVufDF8fHx8MTc2MTE2MTcxNHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Đặng Nguyễn Hoài An',
    source: 'UII ThinkSpace Class Project',
    uploadDate: new Date('2024-10-18'),
    metadata: {
      domain: 'Technology & Innovation',
      field: 'Sustainable Innovation',
      researchStyle: 'Applied Research',
      academicType: 'Student reference material',
    },
    thankYouCount: 18,
    rating: {
      averageRating: 4.6,
      totalRatings: 24,
      distribution: { 1: 0, 2: 0, 3: 3, 4: 7, 5: 14 },
      reviews: [
        {
          id: 'rev-doc2-1',
          userId: 'user-14',
          userName: 'Hoàng Minh Tuấn',
          rating: 5,
          comment: 'Dự án về phát triển lối sống xanh rất thực tiễn và sáng tạo! Ý tưởng hay, trình bày đẹp và có tính ứng dụng cao. Nhóm 6 làm rất tốt!',
          date: new Date('2024-10-20'),
          helpful: 11,
        },
        {
          id: 'rev-doc2-2',
          userId: 'user-15',
          userName: 'Võ Thị Minh Châu',
          rating: 5,
          comment: 'Excellent project on sustainable living! The research is thorough and the proposed solutions are innovative. Great work from Team 6!',
          date: new Date('2024-10-21'),
          helpful: 8,
        },
        {
          id: 'rev-doc2-3',
          userId: 'user-16',
          userName: 'Nguyễn Tuấn Anh',
          rating: 4,
          comment: 'Dự án hay, nhưng có thể bổ sung thêm phần phân tích chi phí để dự án thực tế hơn. Nh��n chung vẫn rất đáng học hỏi!',
          date: new Date('2024-10-22'),
          helpful: 6,
        },
      ],
    },
  },
  {
    id: 'doc-3',
    title: 'Giao_trinh_on_thi_TCF_tieng_Phap',
    thumbnail: 'https://images.unsplash.com/photo-1672638224571-9af5104f4755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBsYW5ndWFnZSUyMGJvb2t8ZW58MXx8fHwxNzYxMjU2OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Nguyễn Phạm Kim Trúc',
    source: 'Institut Français du Vietnam',
    uploadDate: new Date('2024-10-20'),
    metadata: {
      domain: 'Technology & Innovation',
      field: 'Language & Communication',
      researchStyle: 'Practical',
      academicType: 'External resource',
    },
    thankYouCount: 45,
    rating: {
      averageRating: 4.7,
      totalRatings: 52,
      distribution: { 1: 0, 2: 1, 3: 4, 4: 12, 5: 35 },
      reviews: [
        {
          id: 'rev-doc3-1',
          userId: 'user-17',
          userName: 'Phạm Minh Tú',
          rating: 5,
          comment: 'Giáo trình ôn thi TCF rất chi tiết và đầy đủ! Cấu trúc rõ ràng, bài tập đa dạng. Đã giúp mình đậu TCF B2. Cảm ơn Kim Trúc rất nhiều!',
          date: new Date('2024-10-22'),
          helpful: 18,
        },
        {
          id: 'rev-doc3-2',
          userId: 'user-18',
          userName: 'Marie Dubois',
          rating: 5,
          comment: 'Excellent resource for TCF preparation! The exercises are well-structured and cover all test sections comprehensively. Highly recommend for French learners.',
          date: new Date('2024-10-23'),
          helpful: 14,
        },
        {
          id: 'rev-doc3-3',
          userId: 'user-19',
          userName: 'Lê Hoàng Long',
          rating: 4,
          comment: 'Tài liệu tốt cho việc luyện thi. Phần nghe có thể cần thêm nhiều bài tập hơn, nhưng nhìn chung rất hữu ích và dễ theo dõi.',
          date: new Date('2024-10-25'),
          helpful: 9,
        },
      ],
    },
  },
  {
    id: 'doc-4',
    title: 'Hieu_het_ve_cong_nghe_blockchain',
    thumbnail: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neSUyMG5ldHdvcmt8ZW58MXx8fHwxNzYxMjU2OTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Mai Nguyễn Hạnh Phúc',
    source: 'Self-prepared study guide',
    uploadDate: new Date('2024-10-22'),
    file: 'https://example.com/blockchain.pdf',
    metadata: {
      domain: 'Financial Technology',
      field: 'Blockchain Technology',
      researchStyle: 'Technical',
      academicType: 'Specialized/Professional resource',
    },
    thankYouCount: 67,
    rating: {
      averageRating: 4.8,
      totalRatings: 73,
      distribution: { 1: 0, 2: 1, 3: 3, 4: 14, 5: 55 },
      reviews: [
        {
          id: 'rev-doc4-1',
          userId: 'user-20',
          userName: 'Đỗ Tuấn Kiệt',
          rating: 5,
          comment: 'Tài liệu về blockchain hay nhất mình từng đọc! Giải thích từ cơ bản đến nâng cao, có cả ví dụ thực tế về cryptocurrency và smart contracts. Must-read cho ai học FinTech!',
          date: new Date('2024-10-23'),
          helpful: 28,
        },
        {
          id: 'rev-doc4-2',
          userId: 'user-21',
          userName: 'Sarah Johnson',
          rating: 5,
          comment: 'Comprehensive guide to blockchain technology! Clear explanations of consensus mechanisms, distributed ledgers, and real-world applications. Perfect for both beginners and advanced learners.',
          date: new Date('2024-10-24'),
          helpful: 22,
        },
        {
          id: 'rev-doc4-3',
          userId: 'user-22',
          userName: 'Nguyễn Thị Bích Ngọc',
          rating: 5,
          comment: 'Hướng dẫn chi tiết và dễ hiểu về công nghệ blockchain. Phần về ứng dụng trong tài chính rất thực tế. Cảm ơn Hạnh Phúc đã chia sẻ!',
          date: new Date('2024-10-26'),
          helpful: 19,
        },
        {
          id: 'rev-doc4-4',
          userId: 'user-23',
          userName: 'Trần Minh Hoàng',
          rating: 4,
          comment: 'Very good resource for understanding blockchain fundamentals. Would appreciate more content on DeFi and NFTs, but overall excellent material.',
          date: new Date('2024-10-27'),
          helpful: 11,
        },
      ],
    },
  },
  {
    id: 'doc-5',
    title: 'Psychology: The Science of Mind and Behavior (EBook)',
    thumbnail: 'https://images.unsplash.com/photo-1561993629-67302018480e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwc3ljaG9sb2d5JTIwdGV4dGJvb2slMjBzY2llbmNlfGVufDF8fHx8MTc2MTM1NTI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Nguyễn Phan Minh Đức',
    source: 'McGraw-Hill Education',
    uploadDate: new Date('2024-10-24'),
    file: 'https://rowkish.wordpress.com/wp-content/uploads/2019/04/psychology-the-science-of-mind-and-behavior-4th-ed.-m.-passer-et.-al.-mcgraw-hill-2008-bbs.pdf',
    metadata: {
      domain: 'Technology & Innovation',
      field: 'Behavioral Science & Psychology',
      researchStyle: 'Academic',
      academicType: 'External resource',
    },
    thankYouCount: 32,
    courseId: 'welcome-fintech',
    semesterId: 1,
    subjectId: 'intro-psychology',
    rating: {
      averageRating: 4.7,
      totalRatings: 156,
      distribution: { 1: 2, 2: 5, 3: 12, 4: 45, 5: 92 },
      reviews: [
        {
          id: 'r1',
          userId: 'user-1',
          userName: 'Trần Minh Anh',
          rating: 5,
          comment: 'Excellent textbook! Very comprehensive and easy to understand.',
          date: new Date('2024-10-20'),
          helpful: 34,
        },
      ],
    },
  },
  {
    id: 'doc-6',
    title: 'Psychology by David G. Myers (11th Edition)',
    thumbnail: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    author: 'Lê Hoàng Nam',
    source: 'Worth Publishers',
    uploadDate: new Date('2024-10-25'),
    file: 'https://example.com/psychology-myers.pdf',
    metadata: {
      domain: 'Financial Technology',
      field: 'Psychology Fundamentals',
      researchStyle: 'Academic',
      academicType: 'Textbook',
    },
    thankYouCount: 89,
    courseId: 'welcome-fintech',
    semesterId: 1,
    subjectId: 'intro-psychology',
    rating: {
      averageRating: 4.9,
      totalRatings: 203,
      distribution: { 1: 1, 2: 2, 3: 8, 4: 32, 5: 160 },
      reviews: [
        {
          id: 'rev-1',
          userId: 'user-1',
          userName: 'Nguyễn Minh Anh',
          rating: 5,
          comment: 'Cuốn sách này thực sự tuyệt vời! Nội dung được trình bày rất dễ hiểu và có nhiều ví dụ thực tế. Tôi đã hiểu sâu hơn về tâm lý học sau khi đọc.',
          date: new Date('2024-10-20'),
          helpful: 45,
        },
        {
          id: 'rev-2',
          userId: 'user-2',
          userName: 'Trần Văn Hùng',
          rating: 5,
          comment: 'Excellent textbook for psychology students. The research methods chapter is particularly insightful. Highly recommended for anyone studying behavioral sciences.',
          date: new Date('2024-10-22'),
          helpful: 38,
        },
        {
          id: 'rev-3',
          userId: 'user-3',
          userName: 'Lê Thu Hằng',
          rating: 4,
          comment: 'Sách rất hay và bổ ích. Tuy nhiên một số phần hơi dài dòng. Nhìn chung vẫn là tài liệu tham khảo tốt cho môn học.',
          date: new Date('2024-10-23'),
          helpful: 22,
        },
        {
          id: 'rev-4',
          userId: 'user-4',
          userName: 'Phạm Quốc Tuấn',
          rating: 5,
          comment: 'The 11th edition is much better than previous versions. Updated research and new case studies make it very relevant to current psychological practice.',
          date: new Date('2024-10-24'),
          helpful: 31,
        },
        {
          id: 'rev-5',
          userId: 'user-5',
          userName: 'Hoàng Thị Mai',
          rating: 5,
          comment: 'Tài liệu r���t chất lượng, giúp em chuẩn bị tốt cho kỳ thi. Các chương về nhận thức và phát triển tâm lý được viết rất kỹ lưỡng.',
          date: new Date('2024-10-25'),
          helpful: 18,
        },
      ],
    },
  },
  {
    id: 'doc-7',
    title: 'Job_offer_email',
    thumbnail: 'https://images.unsplash.com/photo-1586957960362-65815d739527?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVtYWlsJTIwbGV0dGVyfGVufDF8fHx8MTc2MTQ5ODMxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    author: 'Đặng Nguyễn Quỳnh Anh',
    source: 'Notes from upperclassmen',
    uploadDate: new Date('2024-10-26'),
    file: 'https://www.figma.com/board/bQKm548TO5VAau8En9frtD/-COB1--Ghi-vo%CC%9B%CC%89-Unit-1',
    metadata: {
      domain: 'Technology & Innovation',
      field: 'Business Communication',
      researchStyle: 'Practical',
      academicType: 'External resource',
    },
    thankYouCount: 5,
    rating: {
      averageRating: 4.8,
      totalRatings: 12,
      distribution: { 1: 0, 2: 0, 3: 1, 4: 3, 5: 8 },
      reviews: [
        {
          id: 'rev-job-1',
          userId: 'user-8',
          userName: 'Nguyễn Văn Minh',
          rating: 5,
          comment: 'Perfect template for job offer emails! This helped me understand the professional format and key elements to include. Very practical resource.',
          date: new Date('2024-10-26'),
          helpful: 8,
        },
        {
          id: 'rev-job-2',
          userId: 'user-9',
          userName: 'Trần Thị Hương',
          rating: 5,
          comment: 'Cảm ơn chị Quỳnh Anh đã chia sẻ! Tài liệu rất hữu ích cho môn Business Communication. Mẫu email rất chuyên nghiệp.',
          date: new Date('2024-10-26'),
          helpful: 6,
        },
      ],
    },
  },
];

// Full leaderboard data
const fullLeaderboardEntries: FullLeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'user-1',
    userName: 'Ngân Nguyễn Thị Kim',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    badge: '🏛️ Knowledge Architect',
    badgeIcon: '🏛️',
    frameColor: '#FFD700',
    learningPoints: 450,
    statusPoints: 235,
    statusLevel: 5,
    statusLevelTitle: 'Content Review Expert / Chuyên gia đánh giá nội dung',
    studentsHelped: 342,
    totalViews: 12847,
    totalBookmarks: 456,
    totalThankYous: 289,
    metadataFixes: 45,
  },
  {
    rank: 2,
    userId: 'user-2',
    userName: 'Lê Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    badge: '⏰ Deadline Savior',
    badgeIcon: '⏰',
    frameColor: '#C0C0C0',
    learningPoints: 380,
    statusPoints: 198,
    statusLevel: 4,
    statusLevelTitle: 'Junior Reviewer / Người đánh giá cấp thấp',
    studentsHelped: 278,
    totalViews: 10923,
    totalBookmarks: 398,
    totalThankYous: 234,
    metadataFixes: 38,
  },
  {
    rank: 3,
    userId: 'user-3',
    userName: 'Phạm Thùy Linh',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    badge: '🏆 Community Champion',
    badgeIcon: '����',
    frameColor: '#CD7F32',
    learningPoints: 320,
    statusPoints: 156,
    statusLevel: 4,
    statusLevelTitle: 'Junior Reviewer / Người đánh giá cấp thấp',
    studentsHelped: 215,
    totalViews: 8654,
    totalBookmarks: 312,
    totalThankYous: 198,
    metadataFixes: 29,
  },
  {
    rank: 4,
    userId: 'user-4',
    userName: 'Trần Quốc Bảo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    badge: '📚 Archivist',
    badgeIcon: '📚',
    frameColor: '#4A90E2',
    learningPoints: 280,
    statusPoints: 89,
    statusLevel: 3,
    statusLevelTitle: 'Verified Contributor / Người đóng góp được xác minh',
    studentsHelped: 198,
    totalViews: 7234,
    totalBookmarks: 267,
    totalThankYous: 176,
    metadataFixes: 24,
  },
  {
    rank: 5,
    userId: 'user-5',
    userName: 'Võ Thu Hà',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    badge: '🎓 Study Guide',
    badgeIcon: '🎓',
    frameColor: '#9B59B6',
    learningPoints: 240,
    statusPoints: 67,
    statusLevel: 3,
    statusLevelTitle: 'Verified Contributor / Người đóng góp được xác minh',
    studentsHelped: 167,
    totalViews: 6123,
    totalBookmarks: 234,
    totalThankYous: 145,
    metadataFixes: 19,
  },
];

// Sample contributor stats
const sampleContributorStats: ContributorStats = {
  totalStudentsHelped: 342,
  totalViews: 12847,
  totalDocuments: 47,
  totalBookmarks: 456,
  totalThankYous: 289,
  weeklyViews: [
    { date: '2024-10-20', views: 1234 },
    { date: '2024-10-21', views: 1456 },
    { date: '2024-10-22', views: 1678 },
    { date: '2024-10-23', views: 1890 },
    { date: '2024-10-24', views: 2012 },
    { date: '2024-10-25', views: 2234 },
    { date: '2024-10-26', views: 2343 },
  ],
  spotlightAwards: 3,
  currentStreak: 12,
};

// Sample badges
const sampleBadges: Badge[] = [
  {
    id: 'badge-1',
    name: 'Knowledge Architect',
    description: 'Uploaded 50+ high-quality documents',
    rarity: 'legendary',
    icon: '🏛️',
    color: '#FFD700',
  },
  {
    id: 'badge-2',
    name: 'Community Hero',
    description: 'Helped 300+ students',
    rarity: 'epic',
    icon: '🦸',
    color: '#9B59B6',
  },
  {
    id: 'badge-3',
    name: 'Early Adopter',
    description: 'Joined in the first month',
    rarity: 'rare',
    icon: '🌟',
    color: '#3498DB',
  },
];

// Sample avatar frame
const sampleAvatarFrame: AvatarFrame = {
  id: 'frame-1',
  name: 'Golden Scholar',
  color: '#FFD700',
  gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
  rarity: 'legendary',
};

// Sample user documents
const sampleUserDocuments: UserDocument[] = [
  {
    id: 'doc-1',
    title: 'Tieu_luan_TI0001_Phan_tich_phep_bien_chung_duy_vat',
    views: 2847,
    bookmarks: 156,
    thankYous: 89,
    uploadDate: new Date('2024-10-15'),
  },
  {
    id: 'doc-4',
    title: 'Hieu_het_ve_cong_nghe_blockchain',
    views: 3421,
    bookmarks: 198,
    thankYous: 112,
    uploadDate: new Date('2024-10-22'),
  },
];

// Sample thank you messages
const sampleThankYouMessages = [
  {
    from: 'Lê Minh Tuấn',
    message: 'Cảm ơn bạn rất nhiều! Tài liệu này đã cứu tôi khỏi deadline!',
    date: new Date('2024-10-25'),
  },
  {
    from: 'Trần H��ơng Giang',
    message: 'Tài liệu rất chi tiết và dễ hiểu. Cảm ơn bạn đã chia sẻ!',
    date: new Date('2024-10-24'),
  },
];

// Sample community feed items
const sampleFeedItems: FeedItem[] = [
  {
    id: 'feed-0',
    type: 'new_document',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    data: {
      userName: 'Đặng Nguyễn Quỳnh Anh',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      documentTitle: 'Job_offer_email',
    },
  },
  {
    id: 'feed-1',
    type: 'spotlight',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    data: {
      userName: 'Tr��n Minh Anh',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      message: 'Được vinh danh trong Weekly Spotlight với 2847 lượt xem!',
    },
  },
  {
    id: 'feed-2',
    type: 'thank_you',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    data: {
      userName: 'Lê Minh Tuấn',
      message: 'Cảm ơn Ngân Nguyễn Thị Kim đã chia sẻ tài liệu Blockchain!',
    },
  },
  {
    id: 'feed-3',
    type: 'new_document',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    data: {
      userName: 'Mai Nguyễn Hạnh Phúc',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      documentTitle: 'Hiểu hết về công nghệ Blockchain',
    },
  },
  {
    id: 'feed-4',
    type: 'milestone',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    data: {
      userName: 'Phạm Thùy Linh',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      milestone: '200 sinh viên đã được giúp đỡ',
      count: 200,
    },
  },
  {
    id: 'feed-5',
    type: 'thank_you',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    data: {
      userName: 'Trần Hương Giang',
      message: 'Cảm ơn Lê Hoàng Nam v�� tài liệu Design Thinking!',
    },
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('uii-theme') as Theme;
    return savedTheme || 'light';
  });
  
  const [userPoints, setUserPoints] = useState(150);
  const [statusPoints, setStatusPoints] = useState(85); // Status points for cosmetic unlocks
  const [pointTransactions, setPointTransactions] = useState<PointTransaction[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([
    'welcome-k51',
    'welcome-fintech',
    'welcome-tech-inno',
  ]);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedSemesterId, setSelectedSemesterId] = useState<number | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [showDocumentSearch, setShowDocumentSearch] = useState(false);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [bookmarks, setBookmarks] = useState<DocumentBookmark[]>([]);
  const [currentUser] = useState('Ngân Nguyễn Thị Kim');
  const [favoriteDocumentIds, setFavoriteDocumentIds] = useState<string[]>([]);
  const [readDocumentIds, setReadDocumentIds] = useState<string[]>([]);
  
  // Global Premium unlock state - applies to ALL documents
  const [globalPremiumUnlock, setGlobalPremiumUnlock] = useState<{ unlockedAt: Date; expiresAt: Date } | null>(null);
  
  // Social validation modal state
  const [showSocialValidation, setShowSocialValidation] = useState(false);
  const [lastUploadedDocument, setLastUploadedDocument] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('uii-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setShowDocumentSearch(true);
      }
      if (event.key === 'Escape') {
        setShowDocumentSearch(false);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDocumentSearch]);

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleEnroll = (courseId: string) => {
    const restrictedCourses = ['uii-sandbox-2025', 'ueh-biztech-hackathon'];
    if (restrictedCourses.includes(courseId)) {
      return;
    }
    
    const pointLockedCourses = ['design-thinking-business', 'design-skills-improvement', 'product-management'];
    if (pointLockedCourses.includes(courseId)) {
      return;
    }
    
    if (!enrolledCourseIds.includes(courseId)) {
      setEnrolledCourseIds([...enrolledCourseIds, courseId]);
    }
  };

  const handleUnlockCourse = (courseId: string, cost: number) => {
    if (userPoints >= cost && !enrolledCourseIds.includes(courseId)) {
      const newPoints = userPoints - cost;
      setUserPoints(newPoints);
      setEnrolledCourseIds([...enrolledCourseIds, courseId]);
      
      const transaction: PointTransaction = {
        id: `txn-${Date.now()}`,
        type: 'spend',
        amount: cost,
        description: `Unlocked course: ${courseId}`,
        date: new Date(),
      };
      setPointTransactions([transaction, ...pointTransactions]);
      
      return true;
    }
    return false;
  };

  const handleUnenroll = (courseId: string) => {
    setEnrolledCourseIds(enrolledCourseIds.filter(id => id !== courseId));
  };

  const handleViewCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage('course-summary-' + courseId);
  };

  const handleViewCourseDetails = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage('course-detail-' + courseId);
  };

  const handleUploadDocument = (document: Omit<Document, 'id' | 'uploadDate'>) => {
    const newDocument: Document = {
      ...document,
      id: `doc-${Date.now()}`,
      uploadDate: new Date(),
      thankYouCount: 0,
      status: 'Pending Approval',
    };
    setDocuments([newDocument, ...documents]);
    setLastUploadedDocument(newDocument.title);
    
    // Award 25% of 30 status points for uploading (7.5 points)
    const pointsAwarded = 7.5;
    setStatusPoints(statusPoints + pointsAwarded);
    
    const transaction: PointTransaction = {
      id: `txn-${Date.now()}`,
      type: 'earn',
      amount: pointsAwarded,
      description: `Uploaded document: ${document.title}`,
      date: new Date(),
    };
    setPointTransactions([transaction, ...pointTransactions]);
    
    // Show social validation modal
    setShowSocialValidation(true);
    
    toast.success(language === 'en' ? 'Document uploaded successfully!' : 'Tài liệu đã được tải lên thành công!');
  };

  const handleUploadCourseMaterial = (
    document: Omit<Document, 'id' | 'uploadDate'>, 
    courseId: string,
    semesterId?: number,
    subjectId?: string
  ) => {
    const newDocument: Document = {
      ...document,
      id: `course-doc-${Date.now()}`,
      uploadDate: new Date(),
      thankYouCount: 0,
      status: 'Pending Approval',
    };
    setDocuments([newDocument, ...documents]);
    
    // Award 25% of 30 status points for uploading (7.5 points)
    const pointsAwarded = 7.5;
    const newPoints = userPoints + pointsAwarded;
    setUserPoints(newPoints);
    setStatusPoints(statusPoints + pointsAwarded);
    
    const transaction: PointTransaction = {
      id: `txn-${Date.now()}`,
      type: 'earn',
      amount: pointsAwarded,
      description: `Uploaded course material: ${document.title}`,
      date: new Date(),
    };
    setPointTransactions([transaction, ...pointTransactions]);
    
    toast.success(language === 'en' ? 'Course material uploaded!' : 'Tài liệu khóa học đã được tải lên!');
  };

  const handleViewSemester = (courseId: string, semesterId: number) => {
    setSelectedCourseId(courseId);
    setSelectedSemesterId(semesterId);
    setCurrentPage('semester-detail-' + courseId + '-' + semesterId);
  };

  const handleViewSubject = (courseId: string, semesterId: number, subjectId: string) => {
    setSelectedCourseId(courseId);
    setSelectedSemesterId(semesterId);
    setSelectedSubjectId(subjectId);
    setCurrentPage('document-detail-' + courseId + '-' + semesterId + '-' + subjectId);
  };

  const handleViewDocument = (documentId: string) => {
    setSelectedDocumentId(documentId);
  };

  const handleAddBookmark = (documentId: string, pageNumber?: number, note?: string) => {
    const newBookmark: DocumentBookmark = {
      id: `bookmark-${Date.now()}`,
      documentId,
      pageNumber,
      note,
      createdAt: new Date(),
    };
    setBookmarks([...bookmarks, newBookmark]);
  };

  const handleRemoveBookmark = (documentId: string) => {
    setBookmarks(prevBookmarks =>
      prevBookmarks.filter(b => b.documentId !== documentId)
    );
    setFavoriteDocumentIds(prev => prev.filter(id => id !== documentId));
    setReadDocumentIds(prev => prev.filter(id => id !== documentId));
    toast.success(language === 'en' ? 'Removed from library' : 'Đã xóa khỏi thư viện');
  };

  const handleEarnPoints = (amount: number, description: string) => {
    const newPoints = userPoints + amount;
    setUserPoints(newPoints);
    setStatusPoints(statusPoints + amount);
    
    const transaction: PointTransaction = {
      id: `txn-${Date.now()}`,
      type: 'earn',
      amount: amount,
      description: description,
      date: new Date(),
    };
    setPointTransactions([transaction, ...pointTransactions]);
  };

  const handleUnlockGlobalPremium = () => {
    const UNLOCK_COST = 150;
    const UNLOCK_DURATION_DAYS = 7;

    if (userPoints >= UNLOCK_COST) {
      const now = new Date();
      const expiresAt = new Date(now.getTime() + UNLOCK_DURATION_DAYS * 24 * 60 * 60 * 1000);

      setGlobalPremiumUnlock({
        unlockedAt: now,
        expiresAt: expiresAt,
      });

      // Deduct points
      setUserPoints(userPoints - UNLOCK_COST);
      setStatusPoints(statusPoints - UNLOCK_COST);

      const transaction: PointTransaction = {
        id: `txn-${Date.now()}`,
        type: 'spend',
        amount: UNLOCK_COST,
        description: `Unlocked premium AI & quiz features for all documents`,
        date: new Date(),
      };
      setPointTransactions([transaction, ...pointTransactions]);

      toast.success(
        language === 'en'
          ? `🎉 Premium features unlocked for ALL documents for 7 days! -${UNLOCK_COST} points`
          : `🎉 Tính năng cao c��p đã mở khóa cho TẤT CẢ tài liệu trong 7 ngày! -${UNLOCK_COST} điểm`
      );
    } else {
      toast.error(
        language === 'en'
          ? 'Not enough points to unlock premium features'
          : 'Không đủ điểm để mở khóa tính năng cao cấp'
      );
    }
  };

  const getGlobalPremiumUnlockStatus = () => {
    if (!globalPremiumUnlock) {
      return { isUnlocked: false };
    }

    const now = new Date();
    const isExpired = now.getTime() > new Date(globalPremiumUnlock.expiresAt).getTime();

    if (isExpired) {
      return { isUnlocked: false };
    }

    return {
      isUnlocked: true,
      unlockedAt: globalPremiumUnlock.unlockedAt,
      expiresAt: globalPremiumUnlock.expiresAt,
    };
  };

  const handleSubmitReview = (documentId: string, rating: number, comment: string) => {
    setDocuments(prevDocs =>
      prevDocs.map(doc => {
        if (doc.id === documentId) {
          const newReview = {
            id: `review-${Date.now()}`,
            userId: `user-${Date.now()}`,
            userName: currentUser,
            rating: rating,
            comment: comment,
            date: new Date(),
            helpful: 0,
          };

          const existingRating = doc.rating || {
            documentId: documentId,
            averageRating: 0,
            totalRatings: 0,
            reviews: [],
          };

          const newReviews = [newReview, ...existingRating.reviews];
          const newTotalRatings = existingRating.totalRatings + 1;
          const newAverageRating = 
            ((existingRating.averageRating * existingRating.totalRatings) + rating) / newTotalRatings;

          // Award status points for reviewing
          setStatusPoints(statusPoints + 10);

          return {
            ...doc,
            rating: {
              documentId: documentId,
              averageRating: newAverageRating,
              totalRatings: newTotalRatings,
              reviews: newReviews,
            },
          };
        }
        return doc;
      })
    );
  };

  const handleMarkHelpful = (documentId: string, reviewId: string) => {
    setDocuments(prevDocs =>
      prevDocs.map(doc => {
        if (doc.id === documentId && doc.rating) {
          return {
            ...doc,
            rating: {
              ...doc.rating,
              reviews: doc.rating.reviews.map(review =>
                review.id === reviewId
                  ? { ...review, helpful: review.helpful + 1 }
                  : review
              ),
            },
          };
        }
        return doc;
      })
    );
  };

  // Handle thank you button
  const handleThankYou = (documentId: string) => {
    setDocuments(prevDocs =>
      prevDocs.map(doc => {
        if (doc.id === documentId) {
          const newCount = (doc.thankYouCount || 0) + 1;
          toast.success(language === 'en' ? 'Thank you sent!' : 'Đã gửi lời cảm ơn!');
          return {
            ...doc,
            thankYouCount: newCount,
          };
        }
        return doc;
      })
    );
  };

  const handleToggleFavorite = (documentId: string) => {
    setFavoriteDocumentIds(prev =>
      prev.includes(documentId)
        ? prev.filter(id => id !== documentId)
        : [...prev, documentId]
    );
  };

  const handleToggleRead = (documentId: string) => {
    setReadDocumentIds(prev =>
      prev.includes(documentId)
        ? prev.filter(id => id !== documentId)
        : [...prev, documentId]
    );
  };

  // Convert favorite/read IDs to DocumentBookmark format for FavoritesLibrary
  const documentBookmarks = favoriteDocumentIds.map(docId => ({
    documentId: docId,
    isFavorite: favoriteDocumentIds.includes(docId),
    isRead: readDocumentIds.includes(docId),
    bookmarkedDate: new Date(), // In a real app, this would be tracked
    readDate: readDocumentIds.includes(docId) ? new Date() : undefined,
  }));

  const handleReviewCourse = (courseId: string, rating: number, comment: string) => {
    // Award points for reviewing a course
    const pointsAwarded = 20;
    setUserPoints(userPoints + pointsAwarded);
    setStatusPoints(statusPoints + pointsAwarded);

    const transaction: PointTransaction = {
      id: `txn-${Date.now()}`,
      type: 'earn',
      amount: pointsAwarded,
      description: `Reviewed course: ${courseId}`,
      date: new Date(),
    };
    setPointTransactions([transaction, ...pointTransactions]);
  };

  const selectedDocument = selectedDocumentId 
    ? documents.find(doc => doc.id === selectedDocumentId)
    : null;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900" lang={language === 'vi' ? 'vi' : 'en'}>
      <Toaster position="top-right" richColors />
      <Header 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setShowDocumentSearch(true)}
      />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero onNavigate={setCurrentPage} language={language} />
            <About language={language} />
            <Features language={language} />
            <Programs 
              onNavigate={setCurrentPage}
              language={language}
              enrolledCourseIds={enrolledCourseIds}
              onEnroll={handleEnroll}
              onViewCourse={handleViewCourse}
              userPoints={userPoints}
              onUnlockCourse={handleUnlockCourse}
            />
            <Contact language={language} />
          </>
        )}

        {currentPage === 'about' && <AboutPage language={language} />}

        {currentPage === 'courses' && (
          <MyCourse
            language={language}
            enrolledCourseIds={enrolledCourseIds}
            userPoints={userPoints}
            onUnenroll={handleUnenroll}
            onViewCourse={handleViewCourse}
            onUnlockCourse={handleUnlockCourse}
            onReviewCourse={handleReviewCourse}
          />
        )}

        {currentPage === 'sharing' && !selectedDocument && (
          <Sharing
            language={language}
            documents={documents}
            currentUser={currentUser}
            userPoints={userPoints}
            statusPoints={statusPoints}
            onUploadDocument={handleUploadDocument}
            onViewDocument={handleViewDocument}
            onThankYou={handleThankYou}
            favoriteDocumentIds={favoriteDocumentIds}
            readDocumentIds={readDocumentIds}
            onToggleFavorite={handleToggleFavorite}
            onToggleRead={handleToggleRead}
            spotlightContributors={sampleSpotlightContributors}
            leaderboardEntries={sampleLeaderboardEntries}
            fullLeaderboardEntries={fullLeaderboardEntries}
            globalPremiumUnlock={globalPremiumUnlock}
            onUnlockGlobalPremium={handleUnlockGlobalPremium}
            onNavigateToPointsGuide={() => setCurrentPage('points-guide')}
            onNavigateToLeaderboard={() => setCurrentPage('leaderboard')}
            onNavigateToTechNews={() => setCurrentPage('tech-news')}
            onSubmitReview={handleSubmitReview}
            onMarkHelpful={handleMarkHelpful}
          />
        )}

        {currentPage === 'sharing' && selectedDocument && (
          <DocumentViewer
            document={selectedDocument}
            language={language}
            onBack={() => setSelectedDocumentId(null)}
            userPoints={userPoints}
            isFavorite={favoriteDocumentIds.includes(selectedDocument.id)}
            isRead={readDocumentIds.includes(selectedDocument.id)}
            onToggleFavorite={() => handleToggleFavorite(selectedDocument.id)}
            onToggleRead={() => handleToggleRead(selectedDocument.id)}
            currentUser={currentUser}
            onSubmitReview={handleSubmitReview}
            onMarkHelpful={handleMarkHelpful}
            premiumUnlockStatus={getGlobalPremiumUnlockStatus()}
            onUnlockPremium={handleUnlockGlobalPremium}
          />
        )}

        {currentPage === 'favorites' && (
          <FavoritesLibrary
            language={language}
            documents={documents}
            bookmarks={documentBookmarks}
            onToggleFavorite={handleToggleFavorite}
            onToggleRead={handleToggleRead}
            onRemoveBookmark={handleRemoveBookmark}
            onViewDocument={handleViewDocument}
          />
        )}

        {currentPage === 'points' && (
          <MyPoints
            language={language}
            userPoints={userPoints}
            statusPoints={statusPoints}
            userTitle="Scholar"
            userBadge="🏛️ Knowledge Architect"
            transactions={pointTransactions}
          />
        )}

        {currentPage === 'points-guide' && (
          <PointSystemFullGuide
            language={language}
            onBack={() => setCurrentPage('sharing')}
            leaderboardEntries={fullLeaderboardEntries}
          />
        )}

        {currentPage === 'leaderboard' && (
          <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
            <div className="container mx-auto px-4 pt-32 pb-20">
              <Button
                onClick={() => setCurrentPage('sharing')}
                className="mb-6 bg-blue-600 hover:bg-blue-700 text-white"
              >
                ← {language === 'en' ? 'Back to Sharing' : 'Quay lại Chia sẻ'}
              </Button>
              <Leaderboard
                language={language}
                entries={fullLeaderboardEntries}
                currentUserId={currentUser}
              />
            </div>
          </div>
        )}

        {currentPage === 'tech-news' && (
          <TechNewsPageNew
            language={language}
            onBack={() => setCurrentPage('sharing')}
          />
        )}

        {currentPage === 'profile' && (
          <ContributorProfile
            language={language}
            userName="Ngân Nguyễn Thị Kim"
            userAvatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
            stats={sampleContributorStats}
            badges={sampleBadges}
            currentFrame={sampleAvatarFrame}
            documents={sampleUserDocuments}
            thankYouMessages={sampleThankYouMessages}
          />
        )}

        {currentPage.startsWith('course-summary-') && selectedCourseId && (() => {
          const restrictedCourses = ['uii-sandbox-2025', 'ueh-biztech-hackathon'];
          if (restrictedCourses.includes(selectedCourseId)) {
            return (
              <RestrictedCourse
                language={language}
                courseId={selectedCourseId}
                onNavigate={setCurrentPage}
              />
            );
          }
          return (
            <CourseSummary
              course={getCourses(language).find(c => c.id === selectedCourseId)!}
              language={language}
              onBack={() => setCurrentPage('courses')}
              onViewSemester={handleViewSemester}
            />
          );
        })()}

        {currentPage.startsWith('course-detail-') && selectedCourseId && (() => {
          const restrictedCourses = ['uii-sandbox-2025', 'ueh-biztech-hackathon'];
          if (restrictedCourses.includes(selectedCourseId)) {
            return (
              <RestrictedCourse
                language={language}
                courseId={selectedCourseId}
                onNavigate={setCurrentPage}
              />
            );
          }
          return (
            <CourseDetail
              course={getCourses(language).find(c => c.id === selectedCourseId)!}
              language={language}
              onBack={() => setCurrentPage('courses')}
              isEnrolled={enrolledCourseIds.includes(selectedCourseId)}
              onEnroll={() => handleEnroll(selectedCourseId)}
            />
          );
        })()}

        {currentPage.startsWith('restricted-course-') && (() => {
          const courseId = currentPage.replace('restricted-course-', '');
          return (
            <RestrictedCourse
              language={language}
              courseId={courseId}
              onNavigate={setCurrentPage}
            />
          );
        })()}

        {currentPage.startsWith('semester-detail-') && selectedCourseId && selectedSemesterId !== null && (
          <SemesterDetail
            course={getCourses(language).find(c => c.id === selectedCourseId)!}
            semesterId={selectedSemesterId}
            language={language}
            onBack={() => setCurrentPage('course-summary-' + selectedCourseId)}
            onViewSubject={handleViewSubject}
            onUploadMaterial={handleUploadCourseMaterial}
          />
        )}

        {currentPage.startsWith('document-detail-') && selectedCourseId && selectedSemesterId !== null && selectedSubjectId && (
          <DocumentDetail
            course={getCourses(language).find(c => c.id === selectedCourseId)!}
            semesterId={selectedSemesterId}
            subjectId={selectedSubjectId}
            language={language}
            documents={documents}
            onBack={() => handleViewSemester(selectedCourseId, selectedSemesterId)}
            onUploadMaterial={handleUploadCourseMaterial}
          />
        )}
      </main>
      <Footer language={language} />

      {/* Document Search */}
      {showDocumentSearch && (
        <DocumentSearch
          documents={documents}
          language={language}
          theme={theme}
          onClose={() => setShowDocumentSearch(false)}
          onDocumentClick={(docId) => {
            setSelectedDocumentId(docId);
            setCurrentPage('sharing');
            setShowDocumentSearch(false);
          }}
        />
      )}

      {/* Social Validation Modal */}
      <SocialValidationModal
        isOpen={showSocialValidation}
        onClose={() => setShowSocialValidation(false)}
        language={language}
        documentTitle={lastUploadedDocument}
        estimatedImpact={{
          potentialViews: 150,
          studentsHelped: 25,
          pointsEarned: 7.5,
          badgeProgress: '60%',
        }}
      />
    </div>
  );
}
