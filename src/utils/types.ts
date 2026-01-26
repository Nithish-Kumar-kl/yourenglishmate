
export interface Course {
  id: string;
  name: string;
  description: string;
  target: string;
  color: string;
  accent: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppSection {
  HOME = 'home',
  WHY_US = 'why-us',
  COURSES = 'courses',
  LEVEL_TEST = 'level-test',
  AI_MATE = 'ai-mate'
}
