import { Pencil, X, Save, Clock, Info, CalendarDays } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';
import { TIME_BLOCK_TYPE } from '../../utils/closures/timeBlockCopy';

function TimeBlockEditModal({
  isEditModalOpen,
  closeEditModal,
  editBlockType,
  setEditBlockType,
  editSpecificDate,
  setEditSpecificDate,
  editStartTime,
  setEditStartTime,
  editEndTime,
  setEditEndTime,
  editReason,
  setEditReason,
  editBlockId,
  timeBlockActionLoadingId,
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
            <h3 style={styles.modalTitle}>تعديل فترة عدم التوفر</h3>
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
          <div style={styles.modeSwitchRow}>
            <button
              type="button"
              onClick={() => setEditBlockType(TIME_BLOCK_TYPE.RECURRING)}
              style={{
                ...styles.modeChip,
                ...(editBlockType === TIME_BLOCK_TYPE.RECURRING
                  ? styles.modeChipActive
                  : {}),
              }}
            >
              يتكرر في أيام الدوام
            </button>
            <button
              type="button"
              onClick={() => setEditBlockType(TIME_BLOCK_TYPE.SPECIFIC)}
              style={{
                ...styles.modeChip,
                ...(editBlockType === TIME_BLOCK_TYPE.SPECIFIC ? styles.modeChipActive : {}),
              }}
            >
              ليوم محدد
            </button>
          </div>

          <div
            className="closures-tab-content"
            key={editBlockType}
            style={styles.timeBlockModePanel}
          >
            {editBlockType === TIME_BLOCK_TYPE.SPECIFIC ? (
              <div style={styles.fieldCol}>
                <label style={styles.label}>التاريخ</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <CalendarDays size={16} strokeWidth={2.3} />
                  </span>
                  <input
                    type="date"
                    value={editSpecificDate}
                    onChange={(e) => setEditSpecificDate(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>
            ) : (
              <div style={styles.fieldCol}>
                <label style={styles.label}>نطاق التكرار</label>
                <div style={styles.infoText}>
                  يطبّق على كل يوم مفعّل في ساعات العمل فقط.
                </div>
              </div>
            )}

            <div style={styles.fieldCol}>
              <label style={styles.label}>من الساعة</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <Clock size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="time"
                  value={editStartTime}
                  onChange={(e) => setEditStartTime(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.fieldCol}>
              <label style={styles.label}>إلى الساعة</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <Clock size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="time"
                  value={editEndTime}
                  onChange={(e) => setEditEndTime(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.fieldCol}>
              <label style={styles.label}>السبب (اختياري)</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <Info size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="text"
                  value={editReason}
                  onChange={(e) => setEditReason(e.target.value)}
                  style={styles.input}
                  placeholder="مثال: استراحة غداء"
                />
              </div>
            </div>
          </div>
        </div>

        <div style={styles.modalActions}>
          <button
            type="button"
            onClick={handleSaveEdit}
            disabled={timeBlockActionLoadingId === editBlockId}
            {...getPressHandlers('save-edit-time-block')}
            style={getPressableStyle(styles.primaryButton, 'save-edit-time-block')}
          >
            <span style={styles.buttonContent}>
              <Save size={16} strokeWidth={2.4} />
              <span>
                {timeBlockActionLoadingId === editBlockId
                  ? 'جاري الحفظ...'
                  : 'حفظ التعديلات'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeEditModal}
            {...getPressHandlers('cancel-edit-time-block')}
            style={getPressableStyle(styles.secondaryButton, 'cancel-edit-time-block')}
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

export default TimeBlockEditModal;
