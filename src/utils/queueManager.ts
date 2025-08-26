import { ModalInstance, ModalStatus } from '../types';

export class QueueManager {
  private queue: ModalInstance[] = [];

  addToQueue(modal: ModalInstance): void {
    // Remove existing modal with same ID if exists
    this.queue = this.queue.filter(m => m.id !== modal.id);
    
    // Insert based on priority (higher priority first)
    const insertIndex = this.queue.findIndex(m => m.priority < modal.priority);
    
    if (insertIndex === -1) {
      this.queue.push(modal);
    } else {
      this.queue.splice(insertIndex, 0, modal);
    }
  }

  removeFromQueue(id: string): ModalInstance | null {
    const index = this.queue.findIndex(m => m.id === id);
    if (index !== -1) {
      const removed = this.queue.splice(index, 1)[0];
      return removed || null;
    }
    return null;
  }

  getNextModal(): ModalInstance | null {
    return this.queue.length > 0 ? this.queue[0] || null : null;
  }

  clearQueue(): ModalInstance[] {
    const cleared = [...this.queue];
    this.queue = [];
    return cleared;
  }

  getQueue(): ModalInstance[] {
    return [...this.queue];
  }

  updateModalStatus(id: string, status: ModalStatus, error?: Error): void {
    const modal = this.queue.find(m => m.id === id);
    if (modal) {
      modal.status = status;
      if (error) {
        modal.error = error;
      }
    }
  }

  getQueueLength(): number {
    return this.queue.length;
  }

  hasModal(id: string): boolean {
    return this.queue.some(m => m.id === id);
  }

  getModalById(id: string): ModalInstance | null {
    return this.queue.find(m => m.id === id) || null;
  }
}
