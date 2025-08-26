import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet } from 'react-native';
import { useModalManager } from '../context/ModalManagerContext';
import { LifecycleManager } from '../utils/lifecycleManager';
import { ModalBackdrop } from './ModalBackdrop';

interface SequentialModalContainerProps {
  children?: React.ReactNode;
}

export function SequentialModalContainer({ children }: SequentialModalContainerProps) {
  const modalManager = useModalManager();
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentModal = modalManager.getCurrentModal();

  useEffect(() => {
    if (currentModal && currentModal.status === 'queued') {
      handleShowModal();
    } else if (!currentModal && isVisible) {
      handleHideModal();
    }
  }, [currentModal]);

  const handleShowModal = async () => {
    if (!currentModal || isAnimating) return;

    setIsAnimating(true);
    try {
      await LifecycleManager.handleModalShow(currentModal);
      setIsVisible(true);
    } catch (error) {
      console.error('Error showing modal:', error);
      await modalManager.hideModal(currentModal.id);
    } finally {
      setIsAnimating(false);
    }
  };

  const handleHideModal = async () => {
    if (!currentModal || isAnimating) return;

    setIsAnimating(true);
    try {
      await LifecycleManager.handleModalHide(currentModal);
      setIsVisible(false);
      await modalManager.hideModal(currentModal.id);
    } catch (error) {
      console.error('Error hiding modal:', error);
      setIsVisible(false);
    } finally {
      setIsAnimating(false);
    }
  };

  const handleBackdropPress = () => {
    if (currentModal?.config.backdropDismissible) {
      handleHideModal();
    }
  };

  const handleModalComplete = async () => {
    if (currentModal) {
      try {
        await LifecycleManager.handleModalComplete(currentModal);
      } catch (error) {
        console.error('Error completing modal:', error);
      }
      handleHideModal();
    }
  };

  if (!currentModal || !isVisible) {
    return <>{children}</>;
  }

  const ModalComponent = currentModal.config.component;
  const modalProps = currentModal.config.props || {};

  return (
    <>
      {children}
      <Modal
        visible={isVisible}
        transparent
        animationType="fade"
        onRequestClose={handleHideModal}
        statusBarTranslucent
      >
        <ModalBackdrop onPress={handleBackdropPress} />
        <View style={styles.modalContainer}>
          <ModalComponent
            {...modalProps}
            onComplete={handleModalComplete}
            onClose={handleHideModal}
            isVisible={isVisible}
            modalId={currentModal.id}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
