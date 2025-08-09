import { Task, TaskCategory } from '@/types';

export const categoryColors = {
  morning: {
    primary: '#FF8C42',
    secondary: '#FFE5D6',
    accent: '#FF6B1A',
  },
  babycare: {
    primary: '#FF69B4',
    secondary: '#FFE6F2',
    accent: '#FF1493',
  },
  housework: {
    primary: '#14B8A6',
    secondary: '#E6FFFA',
    accent: '#0F766E',
  },
  personalcare: {
    primary: '#8B5CF6',
    secondary: '#F3E8FF',
    accent: '#7C3AED',
  },
  gardening: {
    primary: '#10B981',
    secondary: '#D1FAE5',
    accent: '#059669',
  },
  evening: {
    primary: '#3B82F6',
    secondary: '#DBEAFE',
    accent: '#1D4ED8',
  },
};

export const categoryTitles = {
  morning: 'Morning Routine',
  babycare: 'Baby Care',
  housework: 'Housework',
  personalcare: 'Personal Care',
  gardening: 'Gardening',
  evening: 'Evening Routine',
};

export const shouldShowTask = (task: Task): boolean => {
  if (task.frequency === 'daily') return true;
  
  if (task.frequency === 'every3days') {
    if (!task.lastCompleted) return true;
    
    const lastCompleted = new Date(task.lastCompleted);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - lastCompleted.getTime()) / (1000 * 60 * 60 * 24));
    
    return diffInDays >= 3;
  }
  
  return true;
};

export const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  
  return date.toLocaleDateString();
};