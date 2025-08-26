import { LifecycleManager } from '../../src/utils/lifecycleManager';
import { ModalPriority } from '../../src/constants';
import { ModalInstance } from '../../src/types';

describe('LifecycleManager', () => {
  const createMockModal = (
    id: string,
    callbacks: {
      onShow?: () => void;
      onHide?: () => void;
      onComplete?: () => void;
      onError?: (error: Error) => void;
    } = {}
  ): ModalInstance => ({
    id,
    config: {
      id,
      component: () => null,
      priority: ModalPriority.MEDIUM,
      ...callbacks,
    },
    status: 'queued',
    timestamp: Date.now(),
    priority: ModalPriority.MEDIUM,
  });

  describe('handleModalShow', () => {
    it('should update modal status to visible', async () => {
      const modal = createMockModal('test-modal');
      await LifecycleManager.handleModalShow(modal);
      expect(modal.status).toBe('visible');
    });

    it('should call onShow callback', async () => {
      const onShow = jest.fn();
      const modal = createMockModal('test-modal', { onShow });
      
      await LifecycleManager.handleModalShow(modal);
      expect(onShow).toHaveBeenCalled();
    });

    it('should handle onShow error', async () => {
      const error = new Error('Show error');
      const onShow = jest.fn().mockRejectedValue(error);
      const onError = jest.fn();
      const modal = createMockModal('test-modal', { onShow, onError });
      
      await expect(LifecycleManager.handleModalShow(modal)).rejects.toThrow('Show error');
      expect(modal.status).toBe('error');
      expect(modal.error).toBe(error);
      expect(onError).toHaveBeenCalledWith(error);
    });
  });

  describe('handleModalHide', () => {
    it('should update modal status to dismissed', async () => {
      const modal = createMockModal('test-modal');
      await LifecycleManager.handleModalHide(modal);
      expect(modal.status).toBe('dismissed');
    });

    it('should call onHide callback', async () => {
      const onHide = jest.fn();
      const modal = createMockModal('test-modal', { onHide });
      
      await LifecycleManager.handleModalHide(modal);
      expect(onHide).toHaveBeenCalled();
    });

    it('should handle onHide error', async () => {
      const error = new Error('Hide error');
      const onHide = jest.fn().mockRejectedValue(error);
      const onError = jest.fn();
      const modal = createMockModal('test-modal', { onHide, onError });
      
      await expect(LifecycleManager.handleModalHide(modal)).rejects.toThrow('Hide error');
      expect(modal.status).toBe('error');
      expect(modal.error).toBe(error);
      expect(onError).toHaveBeenCalledWith(error);
    });
  });

  describe('handleModalComplete', () => {
    it('should call onComplete callback', async () => {
      const onComplete = jest.fn();
      const modal = createMockModal('test-modal', { onComplete });
      
      await LifecycleManager.handleModalComplete(modal);
      expect(onComplete).toHaveBeenCalled();
    });

    it('should handle onComplete error', async () => {
      const error = new Error('Complete error');
      const onComplete = jest.fn().mockRejectedValue(error);
      const onError = jest.fn();
      const modal = createMockModal('test-modal', { onComplete, onError });
      
      await expect(LifecycleManager.handleModalComplete(modal)).rejects.toThrow('Complete error');
      expect(modal.status).toBe('error');
      expect(modal.error).toBe(error);
      expect(onError).toHaveBeenCalledWith(error);
    });
  });

  describe('isModalActive', () => {
    it('should return true for visible modal', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'visible';
      expect(LifecycleManager.isModalActive(modal)).toBe(true);
    });

    it('should return true for queued modal', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'queued';
      expect(LifecycleManager.isModalActive(modal)).toBe(true);
    });

    it('should return false for dismissed modal', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'dismissed';
      expect(LifecycleManager.isModalActive(modal)).toBe(false);
    });

    it('should return false for error modal', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'error';
      expect(LifecycleManager.isModalActive(modal)).toBe(false);
    });
  });

  describe('canShowModal', () => {
    it('should return true for queued modal without error', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'queued';
      expect(LifecycleManager.canShowModal(modal)).toBe(true);
    });

    it('should return false for modal with error', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'queued';
      modal.error = new Error('Test error');
      expect(LifecycleManager.canShowModal(modal)).toBe(false);
    });

    it('should return false for non-queued modal', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'visible';
      expect(LifecycleManager.canShowModal(modal)).toBe(false);
    });
  });

  describe('getModalStatus', () => {
    it('should return modal status', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'visible';
      expect(LifecycleManager.getModalStatus(modal)).toBe('visible');
    });
  });

  describe('hasError', () => {
    it('should return true for modal with error', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'error';
      modal.error = new Error('Test error');
      expect(LifecycleManager.hasError(modal)).toBe(true);
    });

    it('should return false for modal without error', () => {
      const modal = createMockModal('test-modal');
      modal.status = 'visible';
      expect(LifecycleManager.hasError(modal)).toBe(false);
    });
  });

  describe('getError', () => {
    it('should return error for modal with error', () => {
      const error = new Error('Test error');
      const modal = createMockModal('test-modal');
      modal.error = error;
      expect(LifecycleManager.getError(modal)).toBe(error);
    });

    it('should return null for modal without error', () => {
      const modal = createMockModal('test-modal');
      expect(LifecycleManager.getError(modal)).toBeNull();
    });
  });
});
