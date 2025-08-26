import { QueueManager } from '../../src/utils/queueManager';
import { ModalPriority } from '../../src/constants';
import { ModalInstance } from '../../src/types';

describe('QueueManager', () => {
  let queueManager: QueueManager;

  beforeEach(() => {
    queueManager = new QueueManager();
  });

  const createMockModal = (
    id: string,
    priority: ModalPriority = ModalPriority.MEDIUM
  ): ModalInstance => ({
    id,
    config: {
      id,
      component: () => null,
      priority,
    },
    status: 'queued',
    timestamp: Date.now(),
    priority,
  });

  describe('addToQueue', () => {
    it('should add modal to queue', () => {
      const modal = createMockModal('test-modal');
      queueManager.addToQueue(modal);
      expect(queueManager.getQueueLength()).toBe(1);
      expect(queueManager.getQueue()[0].id).toBe('test-modal');
    });

    it('should replace existing modal with same ID', () => {
      const modal1 = createMockModal('same-id', ModalPriority.LOW);
      const modal2 = createMockModal('same-id', ModalPriority.HIGH);
      
      queueManager.addToQueue(modal1);
      queueManager.addToQueue(modal2);
      
      expect(queueManager.getQueueLength()).toBe(1);
      expect(queueManager.getQueue()[0].priority).toBe(ModalPriority.HIGH);
    });

    it('should order modals by priority', () => {
      const lowModal = createMockModal('low', ModalPriority.LOW);
      const highModal = createMockModal('high', ModalPriority.HIGH);
      const mediumModal = createMockModal('medium', ModalPriority.MEDIUM);
      
      queueManager.addToQueue(lowModal);
      queueManager.addToQueue(highModal);
      queueManager.addToQueue(mediumModal);
      
      const queue = queueManager.getQueue();
      expect(queue[0].id).toBe('high');
      expect(queue[1].id).toBe('medium');
      expect(queue[2].id).toBe('low');
    });
  });

  describe('removeFromQueue', () => {
    it('should remove modal from queue', () => {
      const modal = createMockModal('test-modal');
      queueManager.addToQueue(modal);
      expect(queueManager.getQueueLength()).toBe(1);
      
      const removed = queueManager.removeFromQueue('test-modal');
      expect(removed?.id).toBe('test-modal');
      expect(queueManager.getQueueLength()).toBe(0);
    });

    it('should return null when modal not found', () => {
      const removed = queueManager.removeFromQueue('non-existent');
      expect(removed).toBeNull();
    });
  });

  describe('getNextModal', () => {
    it('should return first modal in queue', () => {
      const modal1 = createMockModal('first');
      const modal2 = createMockModal('second');
      
      queueManager.addToQueue(modal1);
      queueManager.addToQueue(modal2);
      
      const next = queueManager.getNextModal();
      expect(next?.id).toBe('first');
    });

    it('should return null when queue is empty', () => {
      const next = queueManager.getNextModal();
      expect(next).toBeNull();
    });
  });

  describe('clearQueue', () => {
    it('should clear all modals from queue', () => {
      const modal1 = createMockModal('first');
      const modal2 = createMockModal('second');
      
      queueManager.addToQueue(modal1);
      queueManager.addToQueue(modal2);
      expect(queueManager.getQueueLength()).toBe(2);
      
      const cleared = queueManager.clearQueue();
      expect(cleared).toHaveLength(2);
      expect(queueManager.getQueueLength()).toBe(0);
    });
  });

  describe('updateModalStatus', () => {
    it('should update modal status', () => {
      const modal = createMockModal('test-modal');
      queueManager.addToQueue(modal);
      
      queueManager.updateModalStatus('test-modal', 'visible');
      const updatedModal = queueManager.getModalById('test-modal');
      expect(updatedModal?.status).toBe('visible');
    });

    it('should update modal status with error', () => {
      const modal = createMockModal('test-modal');
      const error = new Error('Test error');
      queueManager.addToQueue(modal);
      
      queueManager.updateModalStatus('test-modal', 'error', error);
      const updatedModal = queueManager.getModalById('test-modal');
      expect(updatedModal?.status).toBe('error');
      expect(updatedModal?.error).toBe(error);
    });
  });

  describe('hasModal', () => {
    it('should return true when modal exists', () => {
      const modal = createMockModal('test-modal');
      queueManager.addToQueue(modal);
      expect(queueManager.hasModal('test-modal')).toBe(true);
    });

    it('should return false when modal does not exist', () => {
      expect(queueManager.hasModal('non-existent')).toBe(false);
    });
  });

  describe('getModalById', () => {
    it('should return modal when found', () => {
      const modal = createMockModal('test-modal');
      queueManager.addToQueue(modal);
      
      const found = queueManager.getModalById('test-modal');
      expect(found?.id).toBe('test-modal');
    });

    it('should return null when modal not found', () => {
      const found = queueManager.getModalById('non-existent');
      expect(found).toBeNull();
    });
  });
});
