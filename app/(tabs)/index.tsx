import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sun, Moon, Clock, Target } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';
import { UserSelector } from '@/components/UserSelector';
import { shouldShowTask } from '@/utils/taskUtils';

export default function DashboardScreen() {
  const { currentUser, tasks, getTodayProgress, loading } = useApp();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading your wellness tracker...</Text>
      </View>
    );
  }

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.welcomeTitle}>Welcome to My Daily Wellness</Text>
          <Text style={styles.welcomeSubtitle}>Please select or create a user profile</Text>
          <UserSelector />
        </View>
      </SafeAreaView>
    );
  }

  const todayTasks = tasks.filter(shouldShowTask);
  const completedToday = todayTasks.filter(task => {
    if (!task.completedAt) return false;
    const today = new Date().toISOString().split('T')[0];
    return task.completedAt.startsWith(today);
  });

  const todayProgress = getTodayProgress();
  const completionRate = todayProgress?.completionRate || 0;

  const morningTasks = todayTasks.filter(t => t.category === 'morning');
  const eveningTasks = todayTasks.filter(t => t.category === 'evening');
  const completedMorning = morningTasks.filter(t => t.isCompleted).length;
  const completedEvening = eveningTasks.filter(t => t.isCompleted).length;

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : 
                   currentHour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
        >
          <Text style={styles.greeting}>{greeting}, {currentUser.name}!</Text>
          <Text style={styles.subtitle}>Let's make today amazing</Text>
        </LinearGradient>

        <View style={styles.content}>
          <UserSelector />

          {/* Today's Overview */}
          <View style={styles.overviewCard}>
            <Text style={styles.cardTitle}>Today's Overview</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Target size={24} color="#3B82F6" />
                <Text style={styles.statNumber}>{completedToday.length}</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
              <View style={styles.statItem}>
                <Clock size={24} color="#F59E0B" />
                <Text style={styles.statNumber}>{todayTasks.length - completedToday.length}</Text>
                <Text style={styles.statLabel}>Remaining</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: '#10B981' }]}>{completionRate}%</Text>
                <Text style={styles.statLabel}>Progress</Text>
              </View>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>Daily Progress</Text>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: `${completionRate}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {completedToday.length} of {todayTasks.length} tasks completed
            </Text>
          </View>

          {/* Quick Stats */}
          <View style={styles.quickStatsGrid}>
            <View style={[styles.quickStatCard, { backgroundColor: '#FFF7ED' }]}>
              <Sun size={28} color="#FF8C42" />
              <Text style={styles.quickStatTitle}>Morning</Text>
              <Text style={styles.quickStatValue}>{completedMorning}/{morningTasks.length}</Text>
            </View>
            <View style={[styles.quickStatCard, { backgroundColor: '#EFF6FF' }]}>
              <Moon size={28} color="#3B82F6" />
              <Text style={styles.quickStatTitle}>Evening</Text>
              <Text style={styles.quickStatValue}>{completedEvening}/{eveningTasks.length}</Text>
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.activityCard}>
            <Text style={styles.cardTitle}>Recent Activity</Text>
            {completedToday.length > 0 ? (
              completedToday.slice(-3).map(task => (
                <View key={task.id} style={styles.activityItem}>
                  <View style={styles.activityDot} />
                  <Text style={styles.activityText}>{task.title}</Text>
                  <Text style={styles.activityTime}>
                    {task.completedAt ? new Date(task.completedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : ''}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={styles.noActivityText}>No tasks completed yet today</Text>
            )}
          </View>
        </View>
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
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    padding: 16,
    paddingTop: 24,
  },
  overviewCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  progressCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  quickStatsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  quickStatCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
  },
  quickStatTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 8,
  },
  quickStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 4,
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 12,
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  noActivityText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
});