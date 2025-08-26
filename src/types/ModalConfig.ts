import React from 'react';
import { ModalPriority } from '../constants';

export interface ModalConfig {
  id: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
  priority?: ModalPriority;
  canBeInterrupted?: boolean;
  onShow?: () => void;
  onHide?: () => void;
  onComplete?: () => void;
  onError?: (error: Error) => void;
  backdropDismissible?: boolean;
  animationDuration?: number;
}
