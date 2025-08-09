import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Task, DailyProgress } from '@/types';

const STORAGE_KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  TASKS: 'tasks',
  PROGRESS: 'progress',
  REMINDERS: 'reminders',
};

export const StorageService = {
  // User management
  async saveUsers(users: User[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  async getUsers(): Promise<User[]> {
    const users = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  },

  async setCurrentUser(userId: string): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId);
  },

  async getCurrentUser(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  },

  // Task management
  async saveTasks(userId: string, tasks: Task[]): Promise<void> {
    await AsyncStorage.setItem(`${STORAGE_KEYS.TASKS}_${userId}`, JSON.stringify(tasks));
  },

  async getTasks(userId: string): Promise<Task[]> {
    const tasks = await AsyncStorage.getItem(`${STORAGE_KEYS.TASKS}_${userId}`);
    return tasks ? JSON.parse(tasks) : [];
  },

  // Progress tracking
  async saveProgress(progress: DailyProgress): Promise<void> {
    const existing = await this.getProgress(progress.userId);
    const updated = existing.filter(p => p.date !== progress.date);
    updated.push(progress);
    await AsyncStorage.setItem(
      `${STORAGE_KEYS.PROGRESS}_${progress.userId}`, 
      JSON.stringify(updated)
    );
  },

  async getProgress(userId: string): Promise<DailyProgress[]> {
    const progress = await AsyncStorage.getItem(`${STORAGE_KEYS.PROGRESS}_${userId}`);
    return progress ? JSON.parse(progress) : [];
  },

  // Clear all data
  async clearAll(): Promise<void> {
    await AsyncStorage.clear();
  },
};