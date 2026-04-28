import { Eye } from 'lucide-react';
import styles from '../../styles/servicesPageStyles';

function ServiceConfirmModal({
  isConfirmModalOpen,
  closeConfirm,
  confirmActionType,
  confirmPayload,
  confirmLoading,
  confirmTitle,
  confirmMessage,
  confirmConfirmText,
  confirmCancelText,
  getPressHandlers,
  getPressableStyle,
  handleConfirmYes,
  onViewLinkedAppointments,
}) {
  if (!isConfirmModalOpen) return null;

  return (
    <div style={styles.modalOverlay} onMouseDown={() => closeConfirm()}>
      <div
        style={styles.confirmCard}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div style={styles.confirmTop}>
          <h3 style={styles.confirmTitle}>{confirmTitle}</h3>
          <p style={styles.confirmMessage}>{confirmMessage}</p>
        </div>

        {confirmActionType === 'forceDelete' && (
          <div style={styles.forceDeleteHint}>
            يمكنك أيضًا الرجوع ثم استخدام خيار عرض المواعيد المرتبطة قبل التعطيل.
          </div>
        )}

        <div style={styles.confirmActions}>
          {confirmActionType === 'forceDelete' && (
            <button
              type="button"
              onClick={() => {
                closeConfirm(true);
                const { serviceId, serviceName } = confirmPayload || {};
                if (serviceId) {
                  onViewLinkedAppointments(serviceId, serviceName);
                }
              }}
              {...getPressHandlers('view-linked-from-confirm')}
              style={getPressableStyle(styles.viewButton, 'view-linked-from-confirm')}
            >
              <span style={styles.buttonContent}>
                <Eye size={15} strokeWidth={2.4} />
                <span>عرض المواعيد المرتبطة</span>
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleConfirmYes}
            disabled={confirmLoading}
            {...getPressHandlers('confirm-main-action')}
            style={getPressableStyle(styles.primaryButton, 'confirm-main-action')}
          >
            <span style={styles.buttonContent}>
              {confirmLoading ? 'جاري التنفيذ...' : confirmConfirmText}
            </span>
          </button>

          <button
            type="button"
            onClick={() => closeConfirm()}
            disabled={confirmLoading}
            {...getPressHandlers('cancel-main-action')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-main-action')}
          >
            <span style={styles.buttonContent}>{confirmCancelText}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ServiceConfirmModal;