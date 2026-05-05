export interface UsageData {
  screenTimeMinutes: number;
  topApps: Array<{ name: string; minutes: number }>;
  notificationCount: number;
  unlocks: number;
  mostTappedNotificationApp: string;
  avgSessionMinutes: number;
}

export interface DayRating {
  date: string;
  grade: string;
  score: number; // 0-100 for color mapping
}

export interface WittyInsights {
  widgetText: string;
  detailedParagraph: string;
  recommendation: string;
  usageGrade: string;
}
