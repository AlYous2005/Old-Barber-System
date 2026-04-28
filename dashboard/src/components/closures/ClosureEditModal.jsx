import { Pencil, X, Save, CalendarDays, Info } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function ClosureEditModal({
  isEditModalOpen,
  closeEditModal,
  editClosureDate,
  setEditClosureDate,
  editClosureReason,
  setEditClosureReason,
  editClosureId,
  actionLoadingId,
  getPressHandlers,
  getPressableStyle,
  handleSaveEdit,
}) {
  if (!isEditModalOpen) return null;

  return (
    <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
      <div style={styles.modalCard} onMouseDown={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <div style={styles.modalTitleWrap}>
            <span style={styles.modalTitleIcon}>
              <Pencil size={17} strokeWidth={2.4} />
            </span>
            <h3 style={styles.modalTitle}>تعديل يوم الإغلاق</h3>
          </div>

          <button
            type="button"
            onClick={closeEditModal}
            style={styles.modalCloseButton}
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div style={styles.modalBody}>
          <div style={styles.fieldCol}>
            <label style={styles.label}>تاريخ الإغلاق</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <CalendarDays size={16} strokeWidth={2.3} />
              </span>
              <input
                type="date"
                value={editClosureDate}
                onChange={(e) => setEditClosureDate(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.label}>سبب الإغلاق</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Info size={16} strokeWidth={2.3} />
              </span>
              <input
                type="text"
                value={editClosureReason}
                onChange={(e) => setEditClosureReason(e.target.value)}
                style={styles.input}
                placeholder="سبب الإغلاق"
              />
            </div>
          </div>
        </div>

        <div style={styles.modalActions}>
          <button
            type="button"
            onClick={handleSaveEdit}
            disabled={actionLoadingId === editClosureId}
            {...getPressHandlers('save-edit-closure')}
            style={getPressableStyle(styles.primaryButton, 'save-edit-closure')}
          >
            <span style={styles.buttonContent}>
              <Save size={16} strokeWidth={2.4} />
              <span>
                {actionLoadingId === editClosureId
                  ? 'جاري الحفظ...'
                  : 'حفظ التعديلات'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeEditModal}
            {...getPressHandlers('cancel-edit-closure')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-edit-closure')}
          >
            <span style={styles.buttonContent}>
              <X size={16} strokeWidth={2.4} />
              <span>إلغاء</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClosureEditModal;