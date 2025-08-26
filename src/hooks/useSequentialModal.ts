import { useCallback } from 'react';
import { ModalConfig } from '../types';
import { useModalManager } from '../context/ModalManagerContext';

export function useSequentialModal() {
  const modalManager = useModalManager();

  const showModal = useCallback(async (config: ModalConfig) => {
    return await modalManager.showModal(config);
  }, [modalManager]);

  const hideModal = useCallback(async (id: string) => {
    return await modalManager.hideModal(id);
  }, [modalManager]);

  const clearQueue = useCallback(() => {
    modalManager.clearQueue();
  }, [modalManager]);

  return {
    showModal,
    hideModal,
    clearQueue,
    currentModal: modalManager.getCurrentModal(),
    queue: modalManager.getQueue(),
    queueLength: modalManager.getQueueLength(),
    hasModal: modalManager.hasModal,
  };
}
