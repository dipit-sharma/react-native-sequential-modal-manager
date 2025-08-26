import { ModalInstance } from '../types';
import { ModalPriority } from '../constants';

export class PriorityManager {
  static canInterrupt(currentModal: ModalInstance | null, newModal: ModalInstance): boolean {
    if (!currentModal) return true;
    
    // If current modal cannot be interrupted, only URGENT priority can interrupt
    if (!currentModal.config.canBeInterrupted && newModal.priority !== ModalPriority.URGENT) {
      return false;
    }
    
    // Higher priority modals can interrupt lower priority ones
    return newModal.priority > currentModal.priority;
  }

  static shouldReplace(currentModal: ModalInstance | null, newModal: ModalInstance): boolean {
    if (!currentModal) return true;
    
    // Same ID modals should replace each other
    if (currentModal.id === newModal.id) return true;
    
    // Check if new modal can interrupt current modal
    return this.canInterrupt(currentModal, newModal);
  }

  static getPriorityLevel(priority: ModalPriority): string {
    switch (priority) {
      case ModalPriority.LOW:
        return 'LOW';
      case ModalPriority.MEDIUM:
        return 'MEDIUM';
      case ModalPriority.HIGH:
        return 'HIGH';
      case ModalPriority.URGENT:
        return 'URGENT';
      default:
        return 'MEDIUM';
    }
  }

  static comparePriority(a: ModalPriority, b: ModalPriority): number {
    return b - a; // Higher priority first
  }

  static isValidPriority(priority: any): priority is ModalPriority {
    return Object.values(ModalPriority).includes(priority);
  }
}
