import {
  Scissors,
  Clock3,
  Pencil,
  Plus,
  Minus,
  DollarSign,
  X,
} from 'lucide-react';
import styles from '../../styles/servicesPageStyles';

function ServiceEditModal({
  isEditModalOpen,
  closeEditModal,
  editServiceName,
  setEditServiceName,
  editDurationMinutes,
  setEditDurationMinutes,
  editServicePrice,
  setEditServicePrice,
  getPressHandlers,
  getPressableStyle,
  decreaseEditDuration,
  increaseEditDuration,
  decreaseEditPrice,
  increaseEditPrice,
  handleSaveEdit,
}) {
  if (!isEditModalOpen) return null;

  return (
    <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
      <div
        style={styles.modalCard}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div style={styles.modalHeader}>
          <div style={styles.modalTitleWrap}>
            <span style={styles.modalTitleIcon}>
              <Pencil size={17} strokeWidth={2.4} />
            </span>
            <h3 style={styles.modalTitle}>تعديل الخدمة</h3>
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
            <label style={styles.labelCentered}>اسم الخدمة</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Scissors size={16} strokeWidth={2.3} />
              </span>
              <input
                type="text"
                value={editServiceName}
                onChange={(e) => setEditServiceName(e.target.value)}
                style={styles.input}
                placeholder="اسم الخدمة"
              />
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.labelCentered}>مدة الخدمة بالدقائق</label>
            <div style={styles.controlWrap}>
              <button
                type="button"
                onClick={decreaseEditDuration}
                {...getPressHandlers('minus-edit-duration')}
                style={getPressableStyle(styles.adjustButton, 'minus-edit-duration')}
              >
                <Minus size={18} strokeWidth={2.6} />
              </button>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <Clock3 size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="number"
                  value={editDurationMinutes}
                  onChange={(e) => setEditDurationMinutes(e.target.value)}
                  style={styles.input}
                  placeholder="المدة"
                  min="1"
                />
              </div>

              <button
                type="button"
                onClick={increaseEditDuration}
                {...getPressHandlers('plus-edit-duration')}
                style={getPressableStyle(styles.adjustButton, 'plus-edit-duration')}
              >
                <Plus size={18} strokeWidth={2.6} />
              </button>
            </div>
          </div>

          <div style={styles.fieldCol}>
            <label style={styles.labelCentered}>سعر الخدمة</label>
            <div style={styles.controlWrap}>
              <button
                type="button"
                onClick={decreaseEditPrice}
                {...getPressHandlers('minus-edit-price')}
                style={getPressableStyle(styles.adjustButton, 'minus-edit-price')}
              >
                <Minus size={18} strokeWidth={2.6} />
              </button>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <DollarSign size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="number"
                  value={editServicePrice}
                  onChange={(e) => setEditServicePrice(e.target.value)}
                  style={styles.input}
                  placeholder="السعر"
                  min="0"
                />
              </div>

              <button
                type="button"
                onClick={increaseEditPrice}
                {...getPressHandlers('plus-edit-price')}
                style={getPressableStyle(styles.adjustButton, 'plus-edit-price')}
              >
                <Plus size={18} strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </div>

        <div style={styles.modalActions}>
          <button
            type="button"
            onClick={handleSaveEdit}
            {...getPressHandlers('save-edit-service')}
            style={getPressableStyle(styles.primaryButton, 'save-edit-service')}
          >
            <span style={styles.buttonContent}>
              <Pencil size={16} strokeWidth={2.4} />
              <span>حفظ التعديلات</span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeEditModal}
            {...getPressHandlers('cancel-edit-service')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-edit-service')}
          >
            <span style={styles.buttonContent}>
              <X size={16} strokeWidth={2.4} />
              <span>إغلاق</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ServiceEditModal;