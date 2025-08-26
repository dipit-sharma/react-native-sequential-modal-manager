import { useMemo } from 'react';
import { ModalPriority } from '../constants';
import { useModalManager } from '../context/ModalManagerContext';

export function useModalQueue() {
  const modalManager = useModalManager();

  const queue = useMemo(() => {
    return modalManager.getQueue();
  }, [modalManager]);

  const queueLength = useMemo(() => {
    return modalManager.getQueueLength();
  }, [modalManager]);

  const currentModal = useMemo(() => {
    return modalManager.getCurrentModal();
  }, [modalManager]);

  const highPriorityModals = useMemo(() => {
    return queue.filter(m => m.priority >= ModalPriority.HIGH);
  }, [queue]);

  const mediumPriorityModals = useMemo(() => {
    return queue.filter(m => m.priority === ModalPriority.MEDIUM);
  }, [queue]);

  const lowPriorityModals = useMemo(() => {
    return queue.filter(m => m.priority <= ModalPriority.LOW);
  }, [queue]);

  const nextModal = useMemo(() => {
    return queue.length > 0 ? queue[0] : null;
  }, [queue]);

  const clearQueue = useMemo(() => {
    return () => modalManager.clearQueue();
  }, [modalManager]);

  const removeFromQueue = useMemo(() => {
    return (id: string) => modalManager.hideModal(id);
  }, [modalManager]);

  return {
    queue,
    queueLength,
    currentModal,
    nextModal,
    highPriorityModals,
    mediumPriorityModals,
    lowPriorityModals,
    clearQueue,
    removeFromQueue,
    hasModal: modalManager.hasModal,
  };
}
