import {
  Clock3,
  Pencil,
  Save,
  X,
  CheckCircle2,
  XCircle,
  TimerReset,
} from 'lucide-react';
import styles from '../../styles/workingHoursPageStyles';

function WorkingHoursEditModal({
  isEditModalOpen,
  closeEditModal,
  isMobile,
  editDayOfWeek,
  editStartTime,
  setEditStartTime,
  editEndTime,
  setEditEndTime,
  editIsActive,
  actionLoadingDay,
  setEditIsActive,
  getPressHandlers,
  getPressableStyle,
  handleDayStatusToggle,
  handleSaveEdit,
  getDayName,
}) {
  if (!isEditModalOpen) return null;

  return (
    <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
      <div
        style={{
          ...styles.modalCard,
          ...(isMobile ? styles.modalCardMobile : {}),
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div style={styles.modalHeader}>
          <div style={styles.modalTitleWrap}>
            <span style={styles.modalTitleIcon}>
              <Pencil size={17} strokeWidth={2.4} />
            </span>
            <div>
              <h3 style={styles.modalTitle}>تعديل ساعات العمل</h3>
              <p style={styles.modalSubtitle}>{getDayName(editDayOfWeek)}</p>
            </div>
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
          <div
            style={{
              ...styles.toggleCard,
              ...(isMobile ? styles.toggleCardMobile : {}),
            }}
          >
            <div
              style={{
                ...styles.toggleLeftSection,
                ...(isMobile ? styles.toggleLeftSectionMobile : {}),
              }}
            >
              <div style={styles.toggleTextWrap}>
                <h4 style={styles.toggleTitle}>حالة اليوم</h4>

                {!isMobile && (
                  <p style={styles.toggleSubTitle}>
                    يمكنك تعديل حالة اليوم مباشرة وفتح اليوم أو إغلاقه حسب الحاجة
                  </p>
                )}
              </div>

              <div
                style={{
                  ...styles.currentStatusRow,
                  ...(isMobile ? styles.currentStatusRowMobile : {}),
                }}
              >
                <span style={editIsActive ? styles.openBadgeLarge : styles.closedBadgeLarge}>
                  {editIsActive ? (
                    <>
                      <CheckCircle2 size={15} strokeWidth={2.4} />
                      <span>مفتوح</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={15} strokeWidth={2.4} />
                      <span>مغلق</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDayStatusToggle}
              disabled={actionLoadingDay === editDayOfWeek}
              {...getPressHandlers('toggle-day-status')}
              style={getPressableStyle(
                {
                  ...(editIsActive ? styles.closedToggle : styles.openToggle),
                  ...(isMobile ? styles.statusToggleMobile : {}),
                  ...(actionLoadingDay === editDayOfWeek
                    ? { opacity: 0.65, cursor: 'not-allowed' }
                    : {}),
                },
                'toggle-day-status'
              )}
            >
              {editIsActive ? (
                <>
                  <XCircle size={16} strokeWidth={2.4} />
                  <span>تعديل الحالة إلى مغلق</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} strokeWidth={2.4} />
                  <span>تعديل الحالة إلى مفتوح</span>
                </>
              )}
            </button>
          </div>

          {editIsActive ? (
            <div style={styles.timeGrid}>
              <div style={styles.fieldCol}>
                <label style={styles.label}>وقت البداية</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <Clock3 size={16} strokeWidth={2.3} />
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
                <label style={styles.label}>وقت النهاية</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>
                    <Clock3 size={16} strokeWidth={2.3} />
                  </span>
                  <input
                    type="time"
                    value={editEndTime}
                    onChange={(e) => setEditEndTime(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div style={styles.closedHintBox}>
              <span style={styles.closedHintIcon}>
                <TimerReset size={18} strokeWidth={2.3} />
              </span>
              <p style={styles.closedHintText}>
                عند حفظ التعديلات سيتم اعتبار هذا اليوم مغلقًا ولن تظهر له ساعات عمل
              </p>
            </div>
          )}
        </div>

        <div
          style={{
            ...styles.modalActions,
            ...(isMobile ? styles.modalActionsMobile : {}),
          }}
        >
          <button
            type="button"
            onClick={handleSaveEdit}
            disabled={actionLoadingDay === editDayOfWeek || !editIsActive}
            {...getPressHandlers('save-working-hours')}
            style={getPressableStyle(styles.primaryButton, 'save-working-hours')}
          >
            <span style={styles.buttonContent}>
              <Save size={16} strokeWidth={2.4} />
              <span>
                {actionLoadingDay === editDayOfWeek
                  ? 'جاري الحفظ...'
                  : 'حفظ التعديلات'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={closeEditModal}
            {...getPressHandlers('cancel-working-hours')}
            style={getPressableStyle(
              styles.secondaryButton,
              'cancel-working-hours'
            )}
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

export default WorkingHoursEditModal;