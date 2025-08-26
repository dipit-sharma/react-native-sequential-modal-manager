import { useMemo } from 'react';
import { useModalManager } from '../context/ModalManagerContext';

export function useModalInstance(id: string) {
  const modalManager = useModalManager();

  const modalInstance = useMemo(() => {
    const currentModal = modalManager.getCurrentModal();
    if (currentModal?.id === id) {
      return currentModal;
    }
    
    const queuedModal = modalManager.getQueue().find(m => m.id === id);
    return queuedModal || null;
  }, [id, modalManager]);

  const isVisible = useMemo(() => {
    return modalInstance?.status === 'visible';
  }, [modalInstance]);

  const isQueued = useMemo(() => {
    return modalInstance?.status === 'queued';
  }, [modalInstance]);

  const hasError = useMemo(() => {
    return modalInstance?.status === 'error';
  }, [modalInstance]);

  const error = useMemo(() => {
    return modalInstance?.error || null;
  }, [modalInstance]);

  const hideModal = useMemo(() => {
    return () => modalManager.hideModal(id);
  }, [id, modalManager]);

  return {
    modal: modalInstance,
    isVisible,
    isQueued,
    hasError,
    error,
    hideModal,
  };
}
