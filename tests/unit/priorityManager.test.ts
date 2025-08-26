import { PriorityManager } from '../../src/utils/priorityManager';
import { ModalPriority } from '../../src/constants';
import { ModalInstance } from '../../src/types';

describe('PriorityManager', () => {
  const createMockModal = (
    id: string,
    priority: ModalPriority,
    canBeInterrupted = true
  ): ModalInstance => ({
    id,
    config: {
      id,
      component: () => null,
      priority,
      canBeInterrupted,
    },
    status: 'queued',
    timestamp: Date.now(),
    priority,
  });

  describe('canInterrupt', () => {
    it('should return true when no current modal', () => {
      const newModal = createMockModal('new-modal', ModalPriority.MEDIUM);
      expect(PriorityManager.canInterrupt(null, newModal)).toBe(true);
    });

    it('should return true when new modal has higher priority', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.LOW);
      const newModal = createMockModal('new-modal', ModalPriority.HIGH);
      expect(PriorityManager.canInterrupt(currentModal, newModal)).toBe(true);
    });

    it('should return false when new modal has lower priority', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.HIGH);
      const newModal = createMockModal('new-modal', ModalPriority.LOW);
      expect(PriorityManager.canInterrupt(currentModal, newModal)).toBe(false);
    });

    it('should return false when current modal cannot be interrupted and new modal is not urgent', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.MEDIUM, false);
      const newModal = createMockModal('new-modal', ModalPriority.HIGH);
      expect(PriorityManager.canInterrupt(currentModal, newModal)).toBe(false);
    });

    it('should return true when current modal cannot be interrupted but new modal is urgent', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.MEDIUM, false);
      const newModal = createMockModal('new-modal', ModalPriority.URGENT);
      expect(PriorityManager.canInterrupt(currentModal, newModal)).toBe(true);
    });
  });

  describe('shouldReplace', () => {
    it('should return true when no current modal', () => {
      const newModal = createMockModal('new-modal', ModalPriority.MEDIUM);
      expect(PriorityManager.shouldReplace(null, newModal)).toBe(true);
    });

    it('should return true when modals have same ID', () => {
      const currentModal = createMockModal('same-id', ModalPriority.HIGH);
      const newModal = createMockModal('same-id', ModalPriority.LOW);
      expect(PriorityManager.shouldReplace(currentModal, newModal)).toBe(true);
    });

    it('should return true when new modal can interrupt current modal', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.LOW);
      const newModal = createMockModal('new-modal', ModalPriority.HIGH);
      expect(PriorityManager.shouldReplace(currentModal, newModal)).toBe(true);
    });

    it('should return false when new modal cannot interrupt current modal', () => {
      const currentModal = createMockModal('current-modal', ModalPriority.HIGH);
      const newModal = createMockModal('new-modal', ModalPriority.LOW);
      expect(PriorityManager.shouldReplace(currentModal, newModal)).toBe(false);
    });
  });

  describe('getPriorityLevel', () => {
    it('should return correct priority level strings', () => {
      expect(PriorityManager.getPriorityLevel(ModalPriority.LOW)).toBe('LOW');
      expect(PriorityManager.getPriorityLevel(ModalPriority.MEDIUM)).toBe('MEDIUM');
      expect(PriorityManager.getPriorityLevel(ModalPriority.HIGH)).toBe('HIGH');
      expect(PriorityManager.getPriorityLevel(ModalPriority.URGENT)).toBe('URGENT');
    });

    it('should return MEDIUM for invalid priority', () => {
      expect(PriorityManager.getPriorityLevel(999 as ModalPriority)).toBe('MEDIUM');
    });
  });

  describe('comparePriority', () => {
    it('should return zero when priorities are equal', () => {
      expect(PriorityManager.comparePriority(ModalPriority.MEDIUM, ModalPriority.MEDIUM)).toBe(0);
    });
  });

  describe('isValidPriority', () => {
    it('should return true for valid priorities', () => {
      expect(PriorityManager.isValidPriority(ModalPriority.LOW)).toBe(true);
      expect(PriorityManager.isValidPriority(ModalPriority.MEDIUM)).toBe(true);
      expect(PriorityManager.isValidPriority(ModalPriority.HIGH)).toBe(true);
      expect(PriorityManager.isValidPriority(ModalPriority.URGENT)).toBe(true);
    });

    it('should return false for invalid priorities', () => {
      expect(PriorityManager.isValidPriority(999)).toBe(false);
      expect(PriorityManager.isValidPriority('invalid')).toBe(false);
      expect(PriorityManager.isValidPriority(null)).toBe(false);
      expect(PriorityManager.isValidPriority(undefined)).toBe(false);
    });
  });
});
