import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { Check, Mic, Play, Square } from 'lucide-react-native';
import { Task } from '@/types';
import { categoryColors } from '@/utils/taskUtils';
import { useApp } from '@/contexts/AppContext';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { completeTask, addVoiceNote } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  
  const colors = categoryColors[task.category];

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationX > 0) {
        translateX.value = Math.min(event.translationX, 80);
      }
    })
    .onEnd((event) => {
      if (event.translationX > 60) {
        // Complete the task
        runOnJS(completeTask)(task.id);
        translateX.value = withSpring(0);
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const handleVoiceNote = () => {
    Alert.alert(
      'Voice Note',
      'Voice recording feature would be implemented here using expo-av',
      [{ text: 'OK' }]
    );
  };

  const playVoiceNote = () => {
    Alert.alert(
      'Play Voice Note',
      'Voice playback feature would be implemented here',
      [{ text: 'OK' }]
    );
  };

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={[styles.card, { borderLeftColor: colors.primary }]}>
          <View style={styles.content}>
            <View style={styles.taskInfo}>
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  { backgroundColor: task.isCompleted ? colors.primary : 'transparent' },
                  { borderColor: colors.primary }
                ]}
                onPress={() => completeTask(task.id)}
              >
                {task.isCompleted ? (
                  <Check size={16} color="white" />
                ) : (
                  <Square size={16} color={colors.primary} />
                )}
              </TouchableOpacity>
              
              <View style={styles.taskText}>
                <Text 
                  style={[
                    styles.title,
                    task.isCompleted && styles.completedText
                  ]}
                >
                  {task.title}
                </Text>
                {task.description && (
                  <Text style={styles.description}>{task.description}</Text>
                )}
                {task.completedAt && (
                  <Text style={styles.completedAt}>
                    Completed at {new Date(task.completedAt).toLocaleTimeString()}
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: colors.secondary }]}
                onPress={handleVoiceNote}
              >
                <Mic size={18} color={colors.primary} />
              </TouchableOpacity>
              
              {task.voiceNote && (
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: colors.secondary }]}
                  onPress={playVoiceNote}
                >
                  <Play size={18} color={colors.primary} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          
          {translateX.value > 20 && (
            <View style={[styles.swipeIndicator, { backgroundColor: colors.accent }]}>
              <Check size={20} color="white" />
            </View>
          )}
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  taskInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
  },
  completedAt: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swipeIndicator: {
    position: 'absolute',
    right: 16,
    top: '50%',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -16,
  },
});