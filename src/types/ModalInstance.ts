import { ModalConfig } from './ModalConfig';
import { ModalPriority } from '../constants';

export type ModalStatus = 'queued' | 'visible' | 'dismissed' | 'error';

export interface ModalInstance {
  id: string;
  config: ModalConfig;
  status: ModalStatus;
  timestamp: number;
  priority: ModalPriority;
  error?: Error;
}
