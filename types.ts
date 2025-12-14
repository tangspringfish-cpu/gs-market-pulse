export interface NewsItem {
  title: string;
  analysis: string;
  source?: string;
  url?: string;
}

export interface MacroEvent {
  time: string;
  event: string;
  expected: string;
  significance: string;
}

export interface EarningsInfo {
  ticker: string;
  name: string;
  time: 'Pre-Market' | 'After-Hours' | 'TBD';
  outlook: string; // Added field for analysis/commentary
}

export interface Mover {
  ticker: string;
  change: string; // e.g., "+5.2%"
  reason: string;
}

export interface IndustryHotspot {
  sector: string;
  summary: string;
}

export interface DailyReport {
  date: string;
  topNews: NewsItem[];
  macroData: MacroEvent[];
  fomcUpdate: string;
  earnings: {
    preMarket: EarningsInfo[];
    afterHours: EarningsInfo[];
  };
  preMarketMovers: Mover[];
  industryHotspots: IndustryHotspot[];
}

export interface WeeklyEvent {
  day: string;
  event: string;
  importance: 'High' | 'Medium' | 'Low';
}

export interface WeeklyReport {
  weekOf: string;
  marketSummary: string;
  macroOutlook: WeeklyEvent[];
  industryEvents: WeeklyEvent[];
  earningsCalendar: WeeklyEvent[];
  companyEvents: WeeklyEvent[];
  fedActivities: WeeklyEvent[];
  keyTakeaway: string;
}

export enum ViewMode {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
}