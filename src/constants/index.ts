export enum ModalPriority {
  LOW = 0,
  MEDIUM = 1,
  HIGH = 2,
  URGENT = 3,
}

export const DEFAULT_SETTINGS = {
  maxQueueSize: 50,
  defaultAnimationDuration: 300,
  enableLogging: __DEV__,
  enableAnalytics: false,
} as const;

export const MODAL_ACTIONS = {
  SHOW_MODAL: 'SHOW_MODAL',
  HIDE_MODAL: 'HIDE_MODAL',
  CLEAR_QUEUE: 'CLEAR_QUEUE',
  SET_PRIORITY: 'SET_PRIORITY',
  INTERRUPT_MODAL: 'INTERRUPT_MODAL',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
} as const;
