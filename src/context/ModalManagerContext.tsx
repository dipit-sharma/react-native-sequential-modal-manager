import { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { ModalConfig, ModalInstance, ModalManagerState } from '../types';
import { ModalPriority, DEFAULT_SETTINGS, MODAL_ACTIONS } from '../constants';
import { QueueManager } from '../utils/queueManager';
import { PriorityManager } from '../utils/priorityManager';
import { LifecycleManager } from '../utils/lifecycleManager';

interface ModalManagerContextType {
  showModal: (config: ModalConfig) => Promise<void>;
  hideModal: (id: string) => Promise<void>;
  clearQueue: () => void;
  getCurrentModal: () => ModalInstance | null;
  getQueue: () => ModalInstance[];
  getQueueLength: () => number;
  hasModal: (id: string) => boolean;
}

const ModalManagerContext = createContext<ModalManagerContextType | null>(null);

type ModalAction =
  | { type: typeof MODAL_ACTIONS.SHOW_MODAL; payload: ModalInstance }
  | { type: typeof MODAL_ACTIONS.HIDE_MODAL; payload: string }
  | { type: typeof MODAL_ACTIONS.CLEAR_QUEUE }
  | { type: typeof MODAL_ACTIONS.UPDATE_SETTINGS; payload: Partial<ModalManagerState['settings']> };

const initialState: ModalManagerState = {
  currentModal: null,
  queue: [],
  history: [],
  settings: DEFAULT_SETTINGS,
};

function modalReducer(state: ModalManagerState, action: ModalAction): ModalManagerState {
  switch (action.type) {
    case MODAL_ACTIONS.SHOW_MODAL: {
      const newModal = action.payload;
      const queueManager = new QueueManager();
      queueManager.addToQueue(newModal);

      // Check if we should replace current modal
      if (state.currentModal && PriorityManager.shouldReplace(state.currentModal, newModal)) {
        // Add current modal back to queue if it can be interrupted
        if (state.currentModal.config.canBeInterrupted !== false) {
          queueManager.addToQueue(state.currentModal);
        }
        
        return {
          ...state,
          currentModal: newModal,
          queue: queueManager.getQueue(),
          history: [...state.history, state.currentModal],
        };
      }

      return {
        ...state,
        queue: queueManager.getQueue(),
      };
    }

    case MODAL_ACTIONS.HIDE_MODAL: {
      const modalId = action.payload;
      const queueManager = new QueueManager();
      state.queue.forEach(modal => queueManager.addToQueue(modal));

      // If hiding current modal, get next modal from queue
      let newCurrentModal = state.currentModal;
      if (state.currentModal?.id === modalId) {
        newCurrentModal = queueManager.getNextModal();
        if (newCurrentModal) {
          queueManager.removeFromQueue(newCurrentModal.id);
        }
      } else {
        // Remove from queue if it's there
        queueManager.removeFromQueue(modalId);
      }

      return {
        ...state,
        currentModal: newCurrentModal,
        queue: queueManager.getQueue(),
        history: state.currentModal?.id === modalId 
          ? [...state.history, state.currentModal]
          : state.history,
      };
    }

    case MODAL_ACTIONS.CLEAR_QUEUE:
      return {
        ...state,
        queue: [],
      };

    case MODAL_ACTIONS.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    default:
      return state;
  }
}

interface ModalManagerProviderProps {
  children: ReactNode;
  settings?: Partial<ModalManagerState['settings']>;
}

export function ModalManagerProvider({ children, settings }: ModalManagerProviderProps) {
  const [state, dispatch] = useReducer(modalReducer, {
    ...initialState,
    settings: { ...DEFAULT_SETTINGS, ...settings },
  });

  const showModal = useCallback(async (config: ModalConfig) => {
    const modalInstance: ModalInstance = {
      id: config.id,
      config: {
        ...config,
        priority: config.priority || ModalPriority.MEDIUM,
        canBeInterrupted: config.canBeInterrupted ?? true,
        backdropDismissible: config.backdropDismissible ?? true,
        animationDuration: config.animationDuration || state.settings.defaultAnimationDuration,
      },
      status: 'queued',
      timestamp: Date.now(),
      priority: config.priority || ModalPriority.MEDIUM,
    };

    dispatch({ type: MODAL_ACTIONS.SHOW_MODAL, payload: modalInstance });

    // If no current modal, show this one immediately
    if (!state.currentModal) {
      try {
        await LifecycleManager.handleModalShow(modalInstance);
      } catch (error) {
        if (state.settings.enableLogging) {
          console.error('Error showing modal:', error);
        }
        throw error;
      }
    }
  }, [state.currentModal, state.settings]);

  const hideModal = useCallback(async (id: string) => {
    const modalToHide = state.currentModal?.id === id ? state.currentModal : null;
    
    if (modalToHide) {
      try {
        await LifecycleManager.handleModalHide(modalToHide);
      } catch (error) {
        if (state.settings.enableLogging) {
          console.error('Error hiding modal:', error);
        }
        throw error;
      }
    }

    dispatch({ type: MODAL_ACTIONS.HIDE_MODAL, payload: id });
  }, [state.currentModal, state.settings]);

  const clearQueue = useCallback(() => {
    dispatch({ type: MODAL_ACTIONS.CLEAR_QUEUE });
  }, []);

  const getCurrentModal = useCallback(() => {
    return state.currentModal;
  }, [state.currentModal]);

  const getQueue = useCallback(() => {
    return state.queue;
  }, [state.queue]);

  const getQueueLength = useCallback(() => {
    return state.queue.length;
  }, [state.queue]);

  const hasModal = useCallback((id: string) => {
    return state.currentModal?.id === id || state.queue.some(m => m.id === id);
  }, [state.currentModal, state.queue]);

  const contextValue: ModalManagerContextType = {
    showModal,
    hideModal,
    clearQueue,
    getCurrentModal,
    getQueue,
    getQueueLength,
    hasModal,
  };

  return (
    <ModalManagerContext.Provider value={contextValue}>
      {children}
    </ModalManagerContext.Provider>
  );
}

export function useModalManager(): ModalManagerContextType {
  const context = useContext(ModalManagerContext);
  if (!context) {
    throw new Error('useModalManager must be used within a ModalManagerProvider');
  }
  return context;
}
