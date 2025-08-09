import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { TrendingUp, Calendar, Award, Clock } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';
import { ProgressChart } from '@/components/ProgressChart';

export default function ProgressScreen() {
  const { currentUser, progress, tasks, loading } = useApp();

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
        </View>
      </SafeAreaView>
    );
  }

  const weeklyProgress = progress.slice(-7);
  const averageCompletion = weeklyProgress.length > 0 
    ? Math.round(weeklyProgress.reduce((sum, day) => sum + day.completionRate, 0) / weeklyProgress.length)
    : 0;

  const streak = React.useMemo(() => {
    let currentStreak = 0;
    const sortedProgress = [...progress].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    for (const day of sortedProgress) {
      if (day.completionRate >= 80) {
        currentStreak++;
      } else {
        break;
      }
    }

    return currentStreak;
  }, [progress]);

  const totalTasksCompleted = progress.reduce((sum, day) => 
    sum + day.completedTasks.length, 0
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress Tracking</Text>
        <Text style={styles.headerSubtitle}>Monitor your wellness journey</Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Stats Overview */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#ECFDF5' }]}>
            <Award size={24} color="#10B981" />
            <Text style={styles.statNumber}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: '#EFF6FF' }]}>
            <TrendingUp size={24} color="#3B82F6" />
            <Text style={styles.statNumber}>{averageCompletion}%</Text>
            <Text style={styles.statLabel}>Weekly Avg</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: '#FEF3C7' }]}>
            <Clock size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{totalTasksCompleted}</Text>
            <Text style={styles.statLabel}>Total Tasks</Text>
          </View>
        </View>

        {/* Weekly Progress Chart */}
        <ProgressChart progress={progress} />

        {/* Detailed Statistics */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>Weekly Summary</Text>
          
          {weeklyProgress.length > 0 ? (
            weeklyProgress.map((day, index) => (
              <View key={day.date} style={styles.dayRow}>
                <Text style={styles.dayDate}>
                  {new Date(day.date).toLocaleDateString('en', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </Text>
                <View style={styles.dayProgress}>
                  <View style={styles.progressBarSmall}>
                    <View 
                      style={[
                        styles.progressFillSmall, 
                        { 
                          width: `${day.completionRate}%`,
                          backgroundColor: day.completionRate > 80 ? '#10B981' : 
                                         day.completionRate > 50 ? '#F59E0B' : '#EF4444'
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.dayPercentage}>{day.completionRate}%</Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.noDataText}>Start completing tasks to see your progress!</Text>
          )}
        </View>

        {/* Motivational Message */}
        <View style={styles.motivationCard}>
          <Text style={styles.motivationTitle}>
            {streak > 0 ? `Amazing! ${streak} day streak! 🔥` : 'Start your wellness journey today! 💪'}
          </Text>
          <Text style={styles.motivationText}>
            {averageCompletion > 80 
              ? "You're doing incredible! Keep up the fantastic work."
              : averageCompletion > 50
              ? "Great progress! You're building healthy habits."
              : "Every small step counts. You've got this!"
            }
          </Text>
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
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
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
  detailsCard: {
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
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dayDate: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    width: 80,
  },
  dayProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 16,
  },
  progressBarSmall: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: 12,
  },
  progressFillSmall: {
    height: '100%',
    borderRadius: 3,
  },
  dayPercentage: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    width: 40,
    textAlign: 'right',
  },
  noDataText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  motivationCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  motivationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  motivationText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
});