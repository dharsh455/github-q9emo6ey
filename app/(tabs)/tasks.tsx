import React, { useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useApp } from '@/contexts/AppContext';
import { CategorySection } from '@/components/CategorySection';
import { shouldShowTask } from '@/utils/taskUtils';
import { TaskCategory } from '@/types';

export default function TasksScreen() {
  const { currentUser, tasks, loading } = useApp();

  const categorizedTasks = useMemo(() => {
    const todayTasks = tasks.filter(shouldShowTask);
    
    const categories: TaskCategory[] = [
      'morning', 
      'babycare', 
      'housework', 
      'personalcare', 
      'gardening', 
      'evening'
    ];

    return categories.map(category => ({
      category,
      tasks: todayTasks.filter(task => task.category === category),
    })).filter(section => section.tasks.length > 0);
  }, [tasks]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Please select a user first</Text>
          <Text style={styles.emptySubtitle}>Go to Dashboard to choose your profile</Text>
        </View>
      </SafeAreaView>
    );
  }

  const completedTasks = tasks.filter(task => task.isCompleted);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daily Tasks</Text>
        <Text style={styles.headerSubtitle}>
          {completedTasks.length} of {tasks.length} completed
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.swipeHint}>💡 Swipe tasks right to complete them</Text>
        
        {categorizedTasks.map(({ category, tasks: categoryTasks }) => (
          <CategorySection
            key={category}
            category={category}
            tasks={categoryTasks}
          />
        ))}

        {categorizedTasks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySubtitle}>No tasks scheduled for today</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  swipeHint: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});