import { ModalInstance } from './ModalInstance';

export interface ModalManagerSettings {
  maxQueueSize: number;
  defaultAnimationDuration: number;
  enableLogging: boolean;
  enableAnalytics: boolean;
}

export interface ModalManagerState {
  currentModal: ModalInstance | null;
  queue: ModalInstance[];
  history: ModalInstance[];
  settings: ModalManagerSettings;
}
