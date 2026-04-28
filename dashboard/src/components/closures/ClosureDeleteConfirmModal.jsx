import { Trash2, X } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function ClosureDeleteConfirmModal({
  isDeleteConfirmOpen,
  closeDeleteConfirm,
  deleteTarget,
  actionLoadingId,
  getPressHandlers,
  getPressableStyle,
  handleDeleteClosure,
}) {
  if (!isDeleteConfirmOpen) return null;

  return (
    <div style={styles.modalOverlay} onMouseDown={closeDeleteConfirm}>
      <div style={styles.confirmCard} onMouseDown={(e) => e.stopPropagation()}>
        <h3 style={styles.confirmTitle}>تأكيد حذف يوم الإغلاق</h3>
        <p style={styles.confirmMessage}>
          هل تريد حذف يوم الإغلاق بتاريخ "{deleteTarget?.closure_date}"؟
        </p>

        <div style={styles.confirmActions}>
          <button
            type="button"
            onClick={handleDeleteClosure}
            disabled={actionLoadingId === deleteTarget?.id}
            {...getPressHandlers('confirm-delete-closure')}
            style={getPressableStyle(styles.deleteButton, 'confirm-delete-closure')}
          >
            <span style={styles.buttonContent}>
              <Trash2 size={15} strokeWidth={2.4} />
              <span>
                {actionLoadingId === deleteTarget?.id ? 'جاري الحذف...' : 'حذف'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeDeleteConfirm}
            {...getPressHandlers('cancel-delete-closure')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-delete-closure')}
          >
            <span style={styles.buttonContent}>
              <X size={15} strokeWidth={2.4} />
              <span>إلغاء</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClosureDeleteConfirmModal;