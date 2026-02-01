
export type SpreadType = 'single' | 'triple' | 'penta' | 'celtic' | 'eitherOr';

export type Language = 'ko' | 'en' | 'fr' | 'de' | 'ar' | 'zh' | 'ja';

export type BoardCategory = 'experience' | 'research' | 'comfort';

export interface TarotCard {
  id: string;
  name: string;
  keyword: string;
  description: string;
  imageUrl: string;
  positionName?: string;
}

export interface Sephiroth {
  number: number;
  name: string;
  hebrew: string;
  meaning: string;
  planet: string;
  description: string;
  tarotLink: string;
  color: string;
}

export interface GuestbookEntry {
  id: string;
  nickname: string;
  message: string;
  timestamp: number;
  blessing: string;
  attendanceCount: number;
}

export interface BoardEntry {
  id: string;
  title: string;
  author: string;
  content: string;
  category: BoardCategory;
  timestamp: number;
  linkedCardId?: string;
  attendanceCount: number;
}

export interface TarotReading {
  interpretations: {
    position: string;
    cardName: string;
    meaning: string;
  }[];
  crossAnalysis?: string;
  pillarAnalysis?: string;
  comparisonAnalysis?: string;
  comprehensiveAnalysis: string;
  summary: string;
}
