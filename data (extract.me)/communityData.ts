import { SpotlightContributor } from '../components/Homepage';
import { Badge, AvatarFrame, ContributorStats, UserDocument } from '../components/ContributorProfile';
import { LeaderboardEntry } from '../components/Leaderboard';
import { FeedItem } from '../components/CommunityFeed';

// Sample spotlight contributors
export const sampleSpotlightContributors: SpotlightContributor[] = [
  {
    id: 'user-1',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    quote: 'Sharing knowledge isn\'t just about uploading files—it\'s about creating a ripple effect that helps entire communities succeed.',
    weeklyViews: 2847,
    studentsHelped: 342,
    badge: 'Knowledge Architect',
    frameColor: '#f59e0b',
  },
  {
    id: 'user-2',
    name: 'Michael Kim',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    quote: 'Every document I share is a chance to save someone from a deadline disaster. That feeling never gets old!',
    weeklyViews: 1923,
    studentsHelped: 278,
    badge: 'Deadline Savior',
    frameColor: '#8b5cf6',
  },
  {
    id: 'user-3',
    name: 'Emma Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    quote: 'The thank-you messages I receive remind me why this community is so special. We\'re all in this together.',
    weeklyViews: 1654,
    studentsHelped: 215,
    badge: 'Community Champion',
    frameColor: '#ec4899',
  },
];

// Sample badges
export const sampleBadges: Badge[] = [
  {
    id: 'badge-1',
    name: 'First Upload',
    description: 'Uploaded your first document',
    rarity: 'common',
    icon: '📄',
    color: '#6b7280',
  },
  {
    id: 'badge-2',
    name: 'Helpful 10',
    description: 'Helped 10 students',
    rarity: 'common',
    icon: '🤝',
    color: '#6b7280',
  },
  {
    id: 'badge-3',
    name: 'Knowledge Sharer',
    description: 'Uploaded 5 documents',
    rarity: 'rare',
    icon: '📚',
    color: '#3b82f6',
  },
  {
    id: 'badge-4',
    name: 'Deadline Savior',
    description: 'Uploaded during exam week',
    rarity: 'epic',
    icon: '⏰',
    color: '#8b5cf6',
  },
  {
    id: 'badge-5',
    name: 'Community Hero',
    description: 'Received 50 thank yous',
    rarity: 'epic',
    icon: '⭐',
    color: '#8b5cf6',
  },
  {
    id: 'badge-6',
    name: 'Legend',
    description: 'Featured in Weekly Spotlight 5 times',
    rarity: 'legendary',
    icon: '👑',
    color: '#f59e0b',
  },
];

// Sample avatar frames
export const sampleFrames: AvatarFrame[] = [
  {
    id: 'frame-1',
    name: 'Bronze Frame',
    color: '#cd7f32',
    gradient: 'linear-gradient(135deg, #cd7f32, #b87333)',
    rarity: 'common',
  },
  {
    id: 'frame-2',
    name: 'Silver Frame',
    color: '#c0c0c0',
    gradient: 'linear-gradient(135deg, #c0c0c0, #a8a8a8)',
    rarity: 'rare',
  },
  {
    id: 'frame-3',
    name: 'Gold Frame',
    color: '#ffd700',
    gradient: 'linear-gradient(135deg, #ffd700, #ffed4e)',
    rarity: 'epic',
  },
  {
    id: 'frame-4',
    name: 'Diamond Frame',
    color: '#b9f2ff',
    gradient: 'linear-gradient(135deg, #b9f2ff, #89cff0)',
    rarity: 'legendary',
  },
];

// Sample user stats
export const sampleUserStats: ContributorStats = {
  totalStudentsHelped: 342,
  totalViews: 8456,
  totalDocuments: 12,
  totalBookmarks: 234,
  totalThankYous: 67,
  weeklyViews: [
    { date: 'Mon', views: 120 },
    { date: 'Tue', views: 145 },
    { date: 'Wed', views: 198 },
    { date: 'Thu', views: 156 },
    { date: 'Fri', views: 203 },
    { date: 'Sat', views: 89 },
    { date: 'Sun', views: 134 },
  ],
  spotlightAwards: 2,
  currentStreak: 7,
};

// Sample user documents
export const sampleUserDocuments: UserDocument[] = [
  {
    id: 'doc-1',
    title: 'Introduction to Machine Learning - Comprehensive Guide',
    views: 1234,
    bookmarks: 89,
    thankYous: 23,
    uploadDate: new Date('2024-10-15'),
  },
  {
    id: 'doc-2',
    title: 'Advanced Calculus Problem Sets with Solutions',
    views: 987,
    bookmarks: 67,
    thankYous: 18,
    uploadDate: new Date('2024-10-18'),
  },
  {
    id: 'doc-3',
    title: 'Data Structures and Algorithms Notes',
    views: 756,
    bookmarks: 54,
    thankYous: 12,
    uploadDate: new Date('2024-10-20'),
  },
];

// Sample thank you messages
export const sampleThankYouMessages = [
  {
    from: 'Alex Johnson',
    message: 'Your ML guide saved my final project! Thank you so much!',
    date: new Date('2024-10-24'),
  },
  {
    from: 'Jessica Lee',
    message: 'The calculus solutions helped me understand concepts I struggled with for weeks.',
    date: new Date('2024-10-23'),
  },
  {
    from: 'Ryan Patel',
    message: 'Amazing notes! Clear, concise, and exactly what I needed.',
    date: new Date('2024-10-22'),
  },
];

// Sample leaderboard entries
export const sampleLeaderboardEntries: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'user-1',
    userName: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    badge: 'Knowledge Architect',
    badgeIcon: '🏛️',
    frameColor: '#f59e0b',
    studentsHelped: 1245,
    totalViews: 34567,
    totalBookmarks: 892,
    totalThankYous: 245,
    metadataFixes: 67,
  },
  {
    rank: 2,
    userId: 'user-2',
    userName: 'Michael Kim',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    badge: 'Deadline Savior',
    badgeIcon: '⏰',
    frameColor: '#8b5cf6',
    studentsHelped: 987,
    totalViews: 28934,
    totalBookmarks: 734,
    totalThankYous: 198,
    metadataFixes: 54,
  },
  {
    rank: 3,
    userId: 'user-3',
    userName: 'Emma Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    badge: 'Community Champion',
    badgeIcon: '🏆',
    frameColor: '#ec4899',
    studentsHelped: 856,
    totalViews: 23456,
    totalBookmarks: 645,
    totalThankYous: 176,
    metadataFixes: 43,
  },
  {
    rank: 4,
    userId: 'user-4',
    userName: 'David Wong',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    badge: 'Scholar',
    badgeIcon: '📚',
    frameColor: '#3b82f6',
    studentsHelped: 734,
    totalViews: 19876,
    totalBookmarks: 567,
    totalThankYous: 154,
    metadataFixes: 38,
  },
  {
    rank: 5,
    userId: 'user-5',
    userName: 'Sophia Martinez',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    badge: 'Mentor',
    badgeIcon: '🎓',
    frameColor: '#10b981',
    studentsHelped: 623,
    totalViews: 16234,
    totalBookmarks: 489,
    totalThankYous: 132,
    metadataFixes: 31,
  },
  {
    rank: 6,
    userId: 'user-6',
    userName: 'James Taylor',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    badge: 'Helper',
    badgeIcon: '🤝',
    frameColor: '#6b7280',
    studentsHelped: 512,
    totalViews: 13567,
    totalBookmarks: 401,
    totalThankYous: 108,
    metadataFixes: 26,
  },
];

// Sample community feed items
export const sampleFeedItems: FeedItem[] = [
  {
    id: 'feed-1',
    type: 'spotlight',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    data: {
      userName: 'Sarah Chen',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      count: 342,
    },
  },
  {
    id: 'feed-2',
    type: 'thank_you',
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    data: {
      userName: 'Alex Johnson',
      userAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400',
      message: 'Your ML guide saved my final project! Thank you so much!',
      documentTitle: 'Introduction to Machine Learning',
    },
  },
  {
    id: 'feed-3',
    type: 'new_document',
    timestamp: new Date(Date.now() - 1000 * 60 * 90), // 1.5 hours ago
    data: {
      userName: 'Michael Kim',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      documentTitle: 'Advanced React Patterns and Best Practices',
    },
  },
  {
    id: 'feed-4',
    type: 'milestone',
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    data: {
      userName: 'Emma Rodriguez',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      milestone: '100 students helped!',
    },
  },
  {
    id: 'feed-5',
    type: 'thank_you',
    timestamp: new Date(Date.now() - 1000 * 60 * 180), // 3 hours ago
    data: {
      userName: 'Ryan Patel',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      message: 'Amazing notes! Clear, concise, and exactly what I needed.',
      documentTitle: 'Data Structures and Algorithms Notes',
    },
  },
  {
    id: 'feed-6',
    type: 'new_document',
    timestamp: new Date(Date.now() - 1000 * 60 * 240), // 4 hours ago
    data: {
      userName: 'Sophia Martinez',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      documentTitle: 'Organic Chemistry Lab Report Templates',
    },
  },
];
