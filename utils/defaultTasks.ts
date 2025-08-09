import { Task, TaskCategory } from '@/types';

export const createDefaultTasks = (userId: string): Task[] => [
  // Morning Routine
  {
    id: 'morning-1',
    title: 'Wake up',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'morning-2',
    title: 'Exercise (postpartum recovery)',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'morning-3',
    title: 'Cook breakfast',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'morning-4',
    title: 'Wake up baby',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'morning-5',
    title: 'Feed baby',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'morning-6',
    title: 'Complete cooking before baby wakes',
    category: 'morning' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },

  // Baby Care
  {
    id: 'baby-1',
    title: 'Feed baby',
    category: 'babycare' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'baby-2',
    title: 'Put baby to sleep',
    category: 'babycare' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'baby-3',
    title: 'Bathe baby (before afternoon)',
    category: 'babycare' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },

  // Housework
  {
    id: 'house-1',
    title: 'Wash vessels',
    category: 'housework' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'house-2',
    title: 'Swipe the floor',
    category: 'housework' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'house-3',
    title: 'Wash clothes (every 3 days)',
    category: 'housework' as TaskCategory,
    isCompleted: false,
    frequency: 'every3days',
  },

  // Personal Care
  {
    id: 'personal-1',
    title: 'Bathe yourself (before afternoon)',
    category: 'personalcare' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },

  // Gardening
  {
    id: 'garden-1',
    title: 'Water rose plants',
    category: 'gardening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'garden-2',
    title: 'Care for podina (mint)',
    category: 'gardening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'garden-3',
    title: 'Care for malibu plants',
    category: 'gardening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'garden-4',
    title: 'Care for brinjal plants',
    category: 'gardening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'garden-5',
    title: 'Care for chili plants',
    category: 'gardening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },

  // Evening Routine
  {
    id: 'evening-1',
    title: 'Cook dinner (1-2 hours)',
    category: 'evening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'evening-2',
    title: 'Wash vessels',
    category: 'evening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
  {
    id: 'evening-3',
    title: 'Cut veggies for next day',
    category: 'evening' as TaskCategory,
    isCompleted: false,
    frequency: 'daily',
  },
];