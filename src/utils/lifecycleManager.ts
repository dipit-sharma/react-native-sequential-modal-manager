import { ModalInstance, ModalStatus } from '../types';

export class LifecycleManager {
  static async handleModalShow(modal: ModalInstance): Promise<void> {
    try {
      modal.status = 'visible';
      
      if (modal.config.onShow) {
        await modal.config.onShow();
      }
    } catch (error) {
      modal.status = 'error';
      modal.error = error as Error;
      
      if (modal.config.onError) {
        modal.config.onError(error as Error);
      }
      
      throw error;
    }
  }

  static async handleModalHide(modal: ModalInstance): Promise<void> {
    try {
      modal.status = 'dismissed';
      
      if (modal.config.onHide) {
        await modal.config.onHide();
      }
    } catch (error) {
      modal.status = 'error';
      modal.error = error as Error;
      
      if (modal.config.onError) {
        modal.config.onError(error as Error);
      }
      
      throw error;
    }
  }

  static async handleModalComplete(modal: ModalInstance): Promise<void> {
    try {
      if (modal.config.onComplete) {
        await modal.config.onComplete();
      }
    } catch (error) {
      modal.status = 'error';
      modal.error = error as Error;
      
      if (modal.config.onError) {
        modal.config.onError(error as Error);
      }
      
      throw error;
    }
  }

  static isModalActive(modal: ModalInstance): boolean {
    return modal.status === 'visible' || modal.status === 'queued';
  }

  static canShowModal(modal: ModalInstance): boolean {
    return modal.status === 'queued' && !modal.error;
  }

  static getModalStatus(modal: ModalInstance): ModalStatus {
    return modal.status;
  }

  static hasError(modal: ModalInstance): boolean {
    return modal.status === 'error' && !!modal.error;
  }

  static getError(modal: ModalInstance): Error | null {
    return modal.error || null;
  }
}
