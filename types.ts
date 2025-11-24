export enum UserRole {
  LEARNER = 'LEARNER',
  INSTRUCTOR = 'INSTRUCTOR'
}

export enum Language {
  EN = 'EN',
  HI = 'HI'
}

export interface DayModule {
  id: number;
  title: string;
  titleHi: string;
  description: string;
  isLocked: boolean;
  isCompleted: boolean;
  tasks: Task[];
}

export interface Task {
  id: string;
  label: string;
  labelHi: string;
  type: 'video' | 'reading' | 'upload' | 'checklist' | 'quiz';
  completed: boolean;
}

export interface SupplyItem {
  id: string;
  name: string;
  nameHi: string;
  icon: string;
  hasItem: boolean;
}

export interface Feedback {
  clarity: 'Good' | 'Needs Work';
  timing: 'Smooth' | 'Choppy';
  lighting: 'Consistent' | 'Flickering';
  notes: string[];
  actionTip: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface LearnerStats {
  xp: number;
  level: string;
  streak: number;
  completedDays: number;
}