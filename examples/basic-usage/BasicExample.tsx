import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import {
  ModalManagerProvider,
  SequentialModalContainer,
  useSequentialModal,
  ModalPriority,
} from '../../src';

// Example Modal Component
const ExampleModal = ({ title, message, onComplete, onClose }: any) => (
  <View style={styles.modal}>
    <Text style={styles.modalTitle}>{title}</Text>
    <Text style={styles.modalMessage}>{message}</Text>
    <View style={styles.modalButtons}>
      <TouchableOpacity style={styles.button} onPress={onClose}>
        <Text style={styles.buttonText}>Close</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onComplete}>
        <Text style={styles.buttonText}>Complete</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Main App Component
const App = () => (
  <ModalManagerProvider>
    <SequentialModalContainer>
      <MainContent />
    </SequentialModalContainer>
  </ModalManagerProvider>
);

// Content Component with Modal Controls
const MainContent = () => {
  const { showModal, hideModal, currentModal, queueLength } = useSequentialModal();

  const handleShowLowPriorityModal = () => {
    showModal({
      id: 'low-priority-modal',
      component: ExampleModal,
      props: {
        title: 'Low Priority Modal',
        message: 'This is a low priority modal that can be interrupted.',
      },
      priority: ModalPriority.LOW,
      canBeInterrupted: true,
      onShow: () => console.log('Low priority modal shown'),
      onHide: () => console.log('Low priority modal hidden'),
      onComplete: () => console.log('Low priority modal completed'),
    });
  };

  const handleShowHighPriorityModal = () => {
    showModal({
      id: 'high-priority-modal',
      component: ExampleModal,
      props: {
        title: 'High Priority Modal',
        message: 'This is a high priority modal that will interrupt others.',
      },
      priority: ModalPriority.HIGH,
      canBeInterrupted: false,
      onShow: () => console.log('High priority modal shown'),
      onHide: () => console.log('High priority modal hidden'),
      onComplete: () => console.log('High priority modal completed'),
    });
  };

  const handleShowUrgentModal = () => {
    showModal({
      id: 'urgent-modal',
      component: ExampleModal,
      props: {
        title: 'URGENT!',
        message: 'This is an urgent modal that will interrupt everything!',
      },
      priority: ModalPriority.URGENT,
      canBeInterrupted: false,
      onShow: () => Alert.alert('Urgent Modal Shown'),
      onHide: () => console.log('Urgent modal hidden'),
      onComplete: () => console.log('Urgent modal completed'),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sequential Modal Manager</Text>
      <Text style={styles.subtitle}>Basic Usage Example</Text>
      
      <View style={styles.status}>
        <Text>Current Modal: {currentModal?.id || 'None'}</Text>
        <Text>Queue Length: {queueLength}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleShowLowPriorityModal}>
        <Text style={styles.buttonText}>Show Low Priority Modal</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleShowHighPriorityModal}>
        <Text style={styles.buttonText}>Show High Priority Modal</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.urgentButton]} onPress={handleShowUrgentModal}>
        <Text style={styles.buttonText}>Show URGENT Modal</Text>
      </TouchableOpacity>

      {currentModal && (
        <TouchableOpacity 
          style={[styles.button, styles.closeButton]} 
          onPress={() => hideModal(currentModal.id)}
        >
          <Text style={styles.buttonText}>Close Current Modal</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  status: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    width: '100%',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
  },
  urgentButton: {
    backgroundColor: '#FF3B30',
  },
  closeButton: {
    backgroundColor: '#FF9500',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default App;
