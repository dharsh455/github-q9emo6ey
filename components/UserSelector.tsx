import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  TextInput, 
  Alert 
} from 'react-native';
import { User, Plus, Users } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';

export const UserSelector: React.FC = () => {
  const { currentUser, users, setCurrentUser, addUser } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');

  const handleAddUser = async () => {
    if (!newUserName.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: newUserName.trim(),
      createdAt: new Date().toISOString(),
    };

    await addUser(newUser);
    setNewUserName('');
    setShowModal(false);
    setCurrentUser(newUser);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.currentUser}
        onPress={() => setShowModal(true)}
      >
        <User size={20} color="#3B82F6" />
        <Text style={styles.userName}>{currentUser?.name || 'Select User'}</Text>
        <Users size={16} color="#6B7280" />
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select or Add User</Text>
            
            {users.map(user => (
              <TouchableOpacity
                key={user.id}
                style={[
                  styles.userOption,
                  currentUser?.id === user.id && styles.selectedUser
                ]}
                onPress={() => {
                  setCurrentUser(user);
                  setShowModal(false);
                }}
              >
                <User size={20} color="#3B82F6" />
                <Text style={styles.userOptionText}>{user.name}</Text>
              </TouchableOpacity>
            ))}

            <View style={styles.addUserSection}>
              <TextInput
                style={styles.textInput}
                placeholder="Enter new user name"
                value={newUserName}
                onChangeText={setNewUserName}
              />
              <TouchableOpacity
                style={styles.addButton}
                onPress={handleAddUser}
              >
                <Plus size={20} color="white" />
                <Text style={styles.addButtonText}>Add User</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  currentUser: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    padding: 20,
    minWidth: 300,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  userOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    gap: 12,
  },
  selectedUser: {
    backgroundColor: '#DBEAFE',
  },
  userOptionText: {
    fontSize: 16,
    color: '#1F2937',
  },
  addUserSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    marginTop: 12,
    padding: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
  },
});