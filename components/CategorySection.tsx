import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Task, TaskCategory } from '@/types';
import { TaskCard } from './TaskCard';
import { categoryColors, categoryTitles } from '@/utils/taskUtils';

interface CategorySectionProps {
  category: TaskCategory;
  tasks: Task[];
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category, tasks }) => {
  const colors = categoryColors[category];
  const title = categoryTitles[category];

  if (tasks.length === 0) return null;

  const completedCount = tasks.filter(task => task.isCompleted).length;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: colors.secondary }]}>
        <Text style={[styles.title, { color: colors.primary }]}>{title}</Text>
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Text style={styles.badgeText}>{completedCount}/{tasks.length}</Text>
        </View>
      </View>
      
      <View style={styles.tasks}>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  tasks: {
    paddingHorizontal: 4,
  },
});