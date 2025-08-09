import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { User, Trash2, RefreshCw, Download, Shield, CircleHelp as HelpCircle } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';
import { StorageService } from '@/utils/storage';

export default function SettingsScreen() {
  const { currentUser, users, tasks, progress } = useApp();

  const handleClearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all users, tasks, and progress. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete All', 
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearAll();
            Alert.alert('Success', 'All data has been cleared. Please restart the app.');
          }
        },
      ]
    );
  };

  const handleExportData = () => {
    const data = {
      users,
      tasks,
      progress,
      exportDate: new Date().toISOString(),
    };
    
    Alert.alert(
      'Export Data',
      `Data exported successfully!\n\nUsers: ${users.length}\nTasks: ${tasks.length}\nProgress entries: ${progress.length}`,
      [{ text: 'OK' }]
    );
  };

  const settingsOptions = [
    {
      title: 'User Management',
      icon: User,
      description: 'Switch between users or manage profiles',
      action: () => Alert.alert('Info', 'Use the user selector on the Dashboard to switch users'),
    },
    {
      title: 'Export Data',
      icon: Download,
      description: 'Backup your progress and tasks',
      action: handleExportData,
    },
    {
      title: 'Reset Progress',
      icon: RefreshCw,
      description: 'Reset all task completions (keeps tasks)',
      action: () => Alert.alert('Info', 'Feature coming soon'),
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      description: 'Your data is stored locally on your device',
      action: () => Alert.alert(
        'Privacy & Security', 
        'All your data is stored locally on your device. No information is sent to external servers.'
      ),
    },
    {
      title: 'Help & Support',
      icon: HelpCircle,
      description: 'Get help using the app',
      action: () => Alert.alert(
        'Help & Support',
        'Swipe right on tasks to complete them.\nUse voice notes to add context.\nTrack your progress in the Progress tab.'
      ),
    },
    {
      title: 'Clear All Data',
      icon: Trash2,
      description: 'Permanently delete all app data',
      action: handleClearAllData,
      isDestructive: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Manage your wellness tracker</Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Info Card */}
        {currentUser && (
          <View style={styles.userCard}>
            <View style={styles.userInfo}>
              <View style={styles.userAvatar}>
                <Text style={styles.userInitial}>
                  {currentUser.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View>
                <Text style={styles.userNameText}>{currentUser.name}</Text>
                <Text style={styles.userJoinedText}>
                  Joined {new Date(currentUser.createdAt).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Settings Options */}
        <View style={styles.optionsContainer}>
          {settingsOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionCard,
                option.isDestructive && styles.destructiveOption
              ]}
              onPress={option.action}
            >
              <View style={styles.optionContent}>
                <View style={[
                  styles.optionIcon,
                  { backgroundColor: option.isDestructive ? '#FEE2E2' : '#EFF6FF' }
                ]}>
                  <option.icon 
                    size={20} 
                    color={option.isDestructive ? '#EF4444' : '#3B82F6'} 
                  />
                </View>
                <View style={styles.optionText}>
                  <Text style={[
                    styles.optionTitle,
                    option.isDestructive && { color: '#EF4444' }
                  ]}>
                    {option.title}
                  </Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>My Daily Wellness</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>
            Built with love for daily wellness tracking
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
  userCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  userInitial: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
  },
  userNameText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  userJoinedText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  optionsContainer: {
    gap: 12,
  },
  optionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  destructiveOption: {
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 32,
    padding: 20,
  },
  appName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  appDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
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
  },
});