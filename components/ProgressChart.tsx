import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { DailyProgress } from '@/types';

interface ProgressChartProps {
  progress: DailyProgress[];
}

const { width } = Dimensions.get('window');

export const ProgressChart: React.FC<ProgressChartProps> = ({ progress }) => {
  const last7Days = React.useMemo(() => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      
      const dayProgress = progress.find(p => p.date === dateString);
      days.push({
        date: dateString,
        dayName: date.toLocaleDateString('en', { weekday: 'short' }),
        completionRate: dayProgress?.completionRate || 0,
      });
    }
    
    return days;
  }, [progress]);

  const maxHeight = 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Progress</Text>
      <View style={styles.chart}>
        {last7Days.map((day, index) => (
          <View key={day.date} style={styles.barContainer}>
            <View style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: (day.completionRate / 100) * maxHeight,
                    backgroundColor: day.completionRate > 80 ? '#10B981' : 
                                   day.completionRate > 50 ? '#F59E0B' : '#EF4444',
                  }
                ]}
              />
            </View>
            <Text style={styles.dayLabel}>{day.dayName}</Text>
            <Text style={styles.percentLabel}>{day.completionRate}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    height: 100,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: 20,
  },
  bar: {
    width: 16,
    borderRadius: 8,
    minHeight: 4,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 8,
  },
  percentLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
});