import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Task, DailyProgress } from '@/types';
import { StorageService } from '@/utils/storage';
import { createDefaultTasks } from '@/utils/defaultTasks';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  tasks: Task[];
  progress: DailyProgress[];
  setCurrentUser: (user: User | null) => void;
  addUser: (user: User) => void;
  updateTask: (task: Task) => void;
  completeTask: (taskId: string) => void;
  addVoiceNote: (taskId: string, voiceNote: string) => void;
  getTodayProgress: () => DailyProgress | null;
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [progress, setProgress] = useState<DailyProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadUserData(currentUser.id);
    }
  }, [currentUser]);

  const initializeApp = async () => {
    try {
      const existingUsers = await StorageService.getUsers();
      const currentUserId = await StorageService.getCurrentUser();
      
      if (existingUsers.length === 0) {
        // Create default user for Shamati
        const defaultUser: User = {
          id: 'shamati-001',
          name: 'Shamati',
          createdAt: new Date().toISOString(),
        };
        
        await StorageService.saveUsers([defaultUser]);
        await StorageService.setCurrentUser(defaultUser.id);
        setUsers([defaultUser]);
        setCurrentUserState(defaultUser);
        
        // Create default tasks for Shamati
        const defaultTasks = createDefaultTasks(defaultUser.id);
        await StorageService.saveTasks(defaultUser.id, defaultTasks);
      } else {
        setUsers(existingUsers);
        if (currentUserId) {
          const user = existingUsers.find(u => u.id === currentUserId);
          if (user) {
            setCurrentUserState(user);
          }
        }
      }
    } catch (error) {
      console.error('Failed to initialize app:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async (userId: string) => {
    try {
      const userTasks = await StorageService.getTasks(userId);
      const userProgress = await StorageService.getProgress(userId);
      setTasks(userTasks);
      setProgress(userProgress);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const setCurrentUser = async (user: User | null) => {
    setCurrentUserState(user);
    if (user) {
      await StorageService.setCurrentUser(user.id);
    }
  };

  const addUser = async (user: User) => {
    const updatedUsers = [...users, user];
    setUsers(updatedUsers);
    await StorageService.saveUsers(updatedUsers);
    
    // Create default tasks for new user
    const defaultTasks = createDefaultTasks(user.id);
    await StorageService.saveTasks(user.id, defaultTasks);
  };

  const updateTask = async (updatedTask: Task) => {
    if (!currentUser) return;
    
    const updatedTasks = tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    );
    setTasks(updatedTasks);
    await StorageService.saveTasks(currentUser.id, updatedTasks);
  };

  const completeTask = async (taskId: string) => {
    if (!currentUser) return;
    
    const now = new Date().toISOString();
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          isCompleted: !task.isCompleted,
          completedAt: !task.isCompleted ? now : undefined,
          lastCompleted: !task.isCompleted ? now : task.lastCompleted,
        };
      }
      return task;
    });
    
    setTasks(updatedTasks);
    await StorageService.saveTasks(currentUser.id, updatedTasks);
    
    // Update daily progress
    await updateDailyProgress(updatedTasks);
  };

  const addVoiceNote = async (taskId: string, voiceNote: string) => {
    if (!currentUser) return;
    
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { ...task, voiceNote } : task
    );
    setTasks(updatedTasks);
    await StorageService.saveTasks(currentUser.id, updatedTasks);
  };

  const updateDailyProgress = async (currentTasks: Task[]) => {
    if (!currentUser) return;
    
    const today = new Date().toISOString().split('T')[0];
    const completedTasks = currentTasks.filter(task => 
      task.isCompleted && task.completedAt?.startsWith(today)
    );
    
    const todayProgress: DailyProgress = {
      date: today,
      userId: currentUser.id,
      completedTasks: completedTasks.map(t => t.id),
      totalTasks: currentTasks.length,
      completionRate: Math.round((completedTasks.length / currentTasks.length) * 100),
    };
    
    await StorageService.saveProgress(todayProgress);
    
    const updatedProgress = progress.filter(p => p.date !== today);
    updatedProgress.push(todayProgress);
    setProgress(updatedProgress);
  };

  const getTodayProgress = (): DailyProgress | null => {
    const today = new Date().toISOString().split('T')[0];
    return progress.find(p => p.date === today) || null;
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        tasks,
        progress,
        setCurrentUser,
        addUser,
        updateTask,
        completeTask,
        addVoiceNote,
        getTodayProgress,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};