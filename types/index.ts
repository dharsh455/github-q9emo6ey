export interface User {
  id: string;
  name: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  isCompleted: boolean;
  completedAt?: string;
  reminderTime?: string;
  voiceNote?: string;
  frequency: 'daily' | 'every3days';
  lastCompleted?: string;
}

export type TaskCategory = 
  | 'morning' 
  | 'babycare' 
  | 'housework' 
  | 'personalcare' 
  | 'gardening' 
  | 'evening';

export interface DailyProgress {
  date: string;
  userId: string;
  completedTasks: string[];
  totalTasks: number;
  completionRate: number;
}

export interface Reminder {
  id: string;
  taskId: string;
  time: string;
  isActive: boolean;
}