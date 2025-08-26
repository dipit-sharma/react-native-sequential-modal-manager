// React Native Sequential Modal Manager
// Main exports

// Components
export { ModalManagerProvider, useModalManager } from './context/ModalManagerContext';
export { SequentialModalContainer } from './components/SequentialModalContainer';
export { ModalBackdrop } from './components/ModalBackdrop';

// Hooks
export { useSequentialModal } from './hooks/useSequentialModal';
export { useModalInstance } from './hooks/useModalInstance';
export { useModalQueue } from './hooks/useModalQueue';

// Types
export * from './types';

// Constants
export { ModalPriority, DEFAULT_SETTINGS, MODAL_ACTIONS } from './constants';

// Utils
export { QueueManager } from './utils/queueManager';
export { PriorityManager } from './utils/priorityManager';
export { LifecycleManager } from './utils/lifecycleManager';

// Legacy SingletonModal for backward compatibility
export class SingletonModal {
  private static instance: SingletonModal;
  public static show: boolean = false;

  private constructor() {}

  public static getInstance(): SingletonModal {
    if (!SingletonModal.instance) {
      SingletonModal.instance = new SingletonModal();
    }
    return SingletonModal.instance;
  }

  public static showModal(args?: any): void {
    SingletonModal.show = true;
    console.log('Modal shown with args:', args);
  }

  public static hideModal(args?: any): void {
    SingletonModal.show = false;
    console.log('Modal hidden with args:', args);
  }
}

export default SingletonModal; 