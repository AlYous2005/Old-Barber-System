import { Trash2, X } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';
import { formatTimeForInput, timeBlockTypeBadgeLabel } from '../../utils/closures/timeBlockCopy';

function TimeBlockDeleteConfirmModal({
  isDeleteConfirmOpen,
  closeDeleteConfirm,
  deleteTarget,
  timeBlockActionLoadingId,
  getPressHandlers,
  getPressableStyle,
  handleDeleteTimeBlock,
}) {
  if (!isDeleteConfirmOpen) return null;

  const range = deleteTarget
    ? `${formatTimeForInput(deleteTarget.start_time)} — ${formatTimeForInput(deleteTarget.end_time)}`
    : '';

  return (
    <div style={styles.modalOverlay} onMouseDown={closeDeleteConfirm}>
      <div style={styles.confirmCard} onMouseDown={(e) => e.stopPropagation()}>
        <h3 style={styles.confirmTitle}>تأكيد حذف فترة عدم التوفر</h3>
        <p style={styles.confirmMessage}>
          هل تريد حذف الفترة ({timeBlockTypeBadgeLabel(deleteTarget?.block_type)}) — {range}
          {deleteTarget?.specific_date
            ? ` — بتاريخ ${String(deleteTarget.specific_date).slice(0, 10)}`
            : ''}
          ؟
        </p>

        <div style={styles.confirmActions}>
          <button
            type="button"
            onClick={handleDeleteTimeBlock}
            disabled={timeBlockActionLoadingId === deleteTarget?.id}
            {...getPressHandlers('confirm-delete-time-block')}
            style={getPressableStyle(styles.deleteButton, 'confirm-delete-time-block')}
          >
            <span style={styles.buttonContent}>
              <Trash2 size={15} strokeWidth={2.4} />
              <span>
                {timeBlockActionLoadingId === deleteTarget?.id ? 'جاري الحذف...' : 'حذف'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeDeleteConfirm}
            {...getPressHandlers('cancel-delete-time-block')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-delete-time-block')}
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

export default TimeBlockDeleteConfirmModal;
