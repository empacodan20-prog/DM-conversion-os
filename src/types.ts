export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Lesson {
  id: number;
  title: string;
  category: string;
  duration: string; // e.g., "12 mins"
  summary: string;
  audioUrl: string;
  videoUrl: string; // Simulated link
  writtenContent: string[];
  keyTakeaways: string[];
  actionSteps: string[];
  quiz: QuizQuestion[];
}

export interface WorkbookAnswers {
  customerAvatar: {
    avatarName: string;
    targetAudience: string;
    biggestPain: string;
    coreDesires: string;
    buyingObjections: string;
  };
  offerClarity: {
    productName: string;
    pricePoint: string;
    transformation: string;
    bonuses: string;
    guarantee: string;
  };
  objectionMapping: {
    expensiveReply: string;
    thinkAboutItReply: string;
    noMoneyReply: string;
    trustIssueReply: string;
  };
  trustBuilding: {
    storyAngle: string;
    proofMethod: string;
    conversationalHooks: string;
  };
  followUpPlanner: {
    day1Angle: string;
    day3Angle: string;
    day7Angle: string;
    customScripts: string;
  };
  dmAnalysis: {
    whereLeadStuck: string;
    whyTheyGhosted: string;
    reengagementHook: string;
  };
  salesPlanner: {
    monthlyLeadGoal: string;
    dailyConversationTracker: string;
    skillToImprove: string;
  };
}

export interface ProofItem {
  id: string;
  title: string;
  category: 'Testimonials' | 'Screenshots' | 'Success Stories' | 'Before and After Results' | 'Student Wins' | 'Client Wins';
  caption: string;
  description: string;
  date: string;
  rating?: number;
  isCustom?: boolean;
}

export interface ObjectionData {
  id: string;
  title: string;
  whyTheySayIt: string;
  whatItReallyMeans: string;
  recommendedResponse: string;
  alternativeResponse: string;
  mistakesToAvoid: string[];
}

export interface FollowUpScript {
  id: string;
  title: string;
  category: string;
  text: string;
  proTip: string;
}

export interface WordOfPower {
  id: string;
  word: string;
  category: 'Urgency' | 'Trust' | 'Curiosity' | 'Authority' | 'Emotion' | 'Scarcity';
  meaning: string;
  example: string;
}

export interface SimulatorMessage {
  sender: 'prospect' | 'user';
  text: string;
  timestamp: string;
}

export interface SimulatorSession {
  id: string;
  scenarioId: string;
  title: string;
  avatar: string;
  messages: SimulatorMessage[];
  isCompleted: boolean;
  score?: {
    confidence: number;
    persuasion: number;
    clarity: number;
    empathy: number;
    closingAbility: number;
    overall: number;
    feedback: string;
    suggestions: string[];
  };
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  targetCount: number;
  progressKey: string; // key in user stats
  badgeId: string;
  badgeName: string;
  badgeIcon: string;
}

export interface SalesScorecard {
  leadsContacted: number;
  conversationsStarted: number;
  followUpsSent: number;
  repliesReceived: number;
  salesClosed: number;
  revenueGenerated: number;
}

export interface ScorecardLog {
  id: string;
  date: string;
  chatsStarted: number;
  pitchesMade: number;
  closesCount: number;
  revenueInNaira: number;
  niche: string;
}

export interface CommunityComment {
  author: string;
  text: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  authorRole: string;
  title: string;
  content: string;
  likes: number;
  topic: string;
  comments: CommunityComment[];
  timestamp: string;
}

export interface SwipeItem {
  id: string;
  title: string;
  category: 'Openers' | 'Follow-ups' | 'Closers' | 'Scarcity' | 'Urgency' | 'Re-engagement';
  text: string;
  context: string;
}

export interface Mission {
  id: string;
  task: string;
  completed: boolean;
  xp: number;
  category: string;
}

export interface BattleQuestion {
  id: string;
  scenario: string;
  prospectSay: string;
  options: {
    text: string;
    score: number; // e.g. 10 (perfect), 5 (weak), 0 (offensive/awful objection defense)
    feedback: string;
  }[];
}
