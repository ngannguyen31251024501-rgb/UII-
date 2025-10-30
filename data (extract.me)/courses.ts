import { Language } from '../App';

export interface TeacherInfo {
  name: string;
  avatar?: string;
  qualifications?: string[];
  otherPlaces?: string[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  courseType: 'experimental' | 'official'; // OER/summary vs teacher-uploaded
  pointsRequired: number; // 15 for experimental, 50 for official
  teacher?: TeacherInfo; // Only for official courses
  isLocked?: boolean; // Whether the course is locked by default
  isCompetition?: boolean; // True for competitions/events decided by instructors
}

export const getCourses = (language: Language): Course[] => {
  return language === 'en'
    ? [
        {
          id: 'welcome-k51',
          title: 'Welcome Onboard K51',
          subtitle: 'UEH Institute of Innovation',
          image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNsYXNzcm9vbSUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MTIzNzQ5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'welcome-fintech',
          title: 'Welcome to FinTech',
          subtitle: 'UEH Financial Technology',
          image: 'https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwZmluYW5jZSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjEyNTA2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'welcome-tech-inno',
          title: 'Welcome to Tech & Inno',
          subtitle: 'UEH Technology and Innovation',
          image: 'https://images.unsplash.com/photo-1760493828288-d2dbb70d18c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjEyNTA2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'uii-sandbox-2025',
          title: 'UII Sandbox Program 2025',
          subtitle: 'Seeds of Change: Gen Z Technopreneurs',
          image: 'https://images.unsplash.com/photo-1562583616-e8a045ed56e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHByb2dyYW18ZW58MXx8fHwxNzYxMjUwNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: true,
          isCompetition: true, // Competition decided by instructors, not user-enrollable
        },
        {
          id: 'ueh-biztech-hackathon',
          title: 'UEH BizTech Hackathon',
          subtitle: 'The Z Flow - Techstars Valued by the Z Generation',
          image: 'https://images.unsplash.com/photo-1638202677704-b74690bb8fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWNrYXRob24lMjB0ZWFtd29yayUyMGNvZGluZ3xlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: true,
          isCompetition: true, // Competition decided by instructors, not user-enrollable
        },
        {
          id: 'design-thinking-business',
          title: 'Design Thinking in Business',
          subtitle: 'Master innovative problem solving',
          image: 'https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtzaG9wJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYxMTMyMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'Dr. Nguyen Van Minh',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            qualifications: ['PhD in Business Innovation', 'Design Thinking Certified Trainer', '15+ years teaching experience'],
            otherPlaces: ['Stanford D.School', 'IDEO University', 'UEH Business School']
          },
          isLocked: true,
        },
        {
          id: 'design-skills-improvement',
          title: 'Design Skills Improvement',
          subtitle: 'Enhance your creative abilities',
          image: 'https://images.unsplash.com/photo-1742440710402-721332ea7898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjExNzI1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'Prof. Tran Thi Lan',
            avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
            qualifications: ['MFA in Visual Design', 'Adobe Certified Expert', '10+ years industry experience'],
            otherPlaces: ['Parsons School of Design', 'RMIT Vietnam', 'Creative Workshop Studio']
          },
          isLocked: true,
        },
        {
          id: 'product-management',
          title: 'Product Management',
          subtitle: 'Build and launch successful products',
          image: 'https://images.unsplash.com/photo-1681993302983-96d079223a70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV2ZWxvcG1lbnQlMjB0ZWFtfGVufDF8fHx8MTc2MTIzMzQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'Mr. Le Hoang Anh',
            avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400',
            qualifications: ['MBA Stanford Graduate School', 'Certified Scrum Product Owner', 'Ex-Product Lead at Google'],
            otherPlaces: ['Product School', 'General Assembly', 'UEH Innovation Lab']
          },
          isLocked: true,
        },
        {
          id: 'intro-to-ai',
          title: 'Introduction to Artificial Intelligence',
          subtitle: 'Open Educational Resource - Foundations of AI',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: false,
        },
        {
          id: 'blockchain-basics',
          title: 'Blockchain Fundamentals',
          subtitle: 'Open Educational Resource - Understanding Blockchain',
          image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neSUyMGNyeXB0b3xlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: false,
        },
      ]
    : [
        {
          id: 'welcome-k51',
          title: 'Chào mừng khóa học K51',
          subtitle: 'Viện Đổi mới sáng tạo UEH',
          image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNsYXNzcm9vbSUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MTIzNzQ5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'welcome-fintech',
          title: 'Chào mừng đến với FinTech',
          subtitle: 'Công nghệ Tài chính UEH',
          image: 'https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwZmluYW5jZSUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjEyNTA2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'welcome-tech-inno',
          title: 'Chào mừng đến Tech & Inno',
          subtitle: 'Công nghệ và Đổi mới UEH',
          image: 'https://images.unsplash.com/photo-1760493828288-d2dbb70d18c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjEyNTA2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 0,
          isLocked: false,
        },
        {
          id: 'uii-sandbox-2025',
          title: 'Chương trình UII Sandbox 2025',
          subtitle: 'Hạt giống thay đổi: Kỹ nghệ gia Gen Z',
          image: 'https://images.unsplash.com/photo-1562583616-e8a045ed56e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHByb2dyYW18ZW58MXx8fHwxNzYxMjUwNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: true,
          isCompetition: true, // Cuộc thi do giảng viên quyết định, người dùng không thể tự đăng ký
        },
        {
          id: 'ueh-biztech-hackathon',
          title: 'UEH BizTech Hackathon',
          subtitle: 'Z Flow - Giá trị công nghệ của thế hệ Z',
          image: 'https://images.unsplash.com/photo-1638202677704-b74690bb8fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWNrYXRob24lMjB0ZWFtd29yayUyMGNvZGluZ3xlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: true,
          isCompetition: true, // Cuộc thi do giảng viên quyết định, người dùng không thể tự đăng ký
        },
        {
          id: 'design-thinking-business',
          title: 'Tư duy thiết kế trong Kinh doanh',
          subtitle: 'Làm chủ giải quyết vấn đề sáng tạo',
          image: 'https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtzaG9wJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYxMTMyMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'TS. Nguyễn Văn Minh',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            qualifications: ['Tiến sĩ Đổi mới Kinh doanh', 'Chứng chỉ Đào tạo Tư duy Thiết kế', 'Hơn 15 năm kinh nghiệm giảng dạy'],
            otherPlaces: ['Stanford D.School', 'IDEO University', 'Trường Kinh doanh UEH']
          },
          isLocked: true,
        },
        {
          id: 'design-skills-improvement',
          title: 'Cải thiện kỹ năng Thiết kế',
          subtitle: 'Nâng cao khả năng sáng tạo của bạn',
          image: 'https://images.unsplash.com/photo-1742440710402-721332ea7898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjExNzI1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'PGS. Trần Thị Lan',
            avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
            qualifications: ['Thạc sĩ Mỹ thuật Thiết kế Trực quan', 'Chuyên gia Adobe', 'Hơn 10 năm kinh nghiệm trong ngành'],
            otherPlaces: ['Parsons School of Design', 'RMIT Việt Nam', 'Xưởng Sáng tạo']
          },
          isLocked: true,
        },
        {
          id: 'product-management',
          title: 'Quản lý Sản phẩm',
          subtitle: 'Xây dựng và ra mắt sản phẩm thành công',
          image: 'https://images.unsplash.com/photo-1681993302983-96d079223a70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV2ZWxvcG1lbnQlMjB0ZWFtfGVufDF8fHx8MTc2MTIzMzQwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'official',
          pointsRequired: 50,
          teacher: {
            name: 'Thầy Lê Hoàng Anh',
            avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400',
            qualifications: ['MBA Stanford', 'Chứng chỉ Scrum Product Owner', 'Cựu Trưởng phòng Sản phẩm Google'],
            otherPlaces: ['Product School', 'General Assembly', 'Phòng Lab Đổi mới UEH']
          },
          isLocked: true,
        },
        {
          id: 'intro-to-ai',
          title: 'Nhập môn Trí tuệ Nhân tạo',
          subtitle: 'Tài nguyên Giáo dục Mở - Nền tảng AI',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: false,
        },
        {
          id: 'blockchain-basics',
          title: 'Cơ bản về Blockchain',
          subtitle: 'Tài nguyên Giáo dục Mở - Hiểu về Blockchain',
          image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neSUyMGNyeXB0b3xlbnwxfHx8fDE3NjEyNTA2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          courseType: 'experimental',
          pointsRequired: 15,
          isLocked: false,
        },
      ];
};
