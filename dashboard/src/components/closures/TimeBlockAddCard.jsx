import { Clock, Info, Plus, X, CalendarDays } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';
import { TIME_BLOCK_TYPE } from '../../utils/closures/timeBlockCopy';

function TimeBlockAddCard({
  animateIn,
  formBlockType,
  setFormBlockType,
  formSpecificDate,
  setFormSpecificDate,
  formStartTime,
  setFormStartTime,
  formEndTime,
  setFormEndTime,
  formReason,
  setFormReason,
  timeBlockActionLoadingId,
  getPressHandlers,
  getPressableStyle,
  handleCreateTimeBlock,
  handleResetAddForm,
}) {
  return (
    <div
      style={{
        ...styles.addCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        transitionDelay: '0.06s',
        border: '1px solid #e8ecf1',
        background: 'linear-gradient(180deg, #fafbff 0%, #f4f7fb 100%)',
      }}
    >
      <div style={styles.addCardHeader}>
        <div style={styles.addCardTitleWrap}>
          <span
            style={{
              ...styles.addCardIcon,
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              boxShadow: '0 10px 18px rgba(79,70,229,0.2)',
            }}
          >
            <Clock size={18} strokeWidth={2.5} />
          </span>
          <div>
            <h3 style={styles.addCardTitle}>فترة عدم توفر</h3>
            <p style={styles.addCardSubtitle}>
              استراحة غداء متكررة، مشوار خاص ليوم واحد، أو أي فترة داخل يوم الدوام.
            </p>
          </div>
        </div>
      </div>

      <div style={styles.modeSwitchRow} role="group" aria-label="نوع الفترة">
        <button
          type="button"
          onClick={() => setFormBlockType(TIME_BLOCK_TYPE.RECURRING)}
          style={{
            ...styles.modeChip,
            ...(formBlockType === TIME_BLOCK_TYPE.RECURRING
              ? styles.modeChipActive
              : {}),
          }}
        >
          يتكرر في أيام الدوام
        </button>
        <button
          type="button"
          onClick={() => setFormBlockType(TIME_BLOCK_TYPE.SPECIFIC)}
          style={{
            ...styles.modeChip,
            ...(formBlockType === TIME_BLOCK_TYPE.SPECIFIC ? styles.modeChipActive : {}),
          }}
        >
          ليوم محدد
        </button>
      </div>

      <div
        className="closures-tab-content"
        key={formBlockType}
        style={styles.tabContentShell}
      >
        <div style={styles.formGrid}>
          {formBlockType === TIME_BLOCK_TYPE.SPECIFIC ? (
            <div style={styles.fieldCol}>
              <label style={styles.label}>التاريخ</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>
                  <CalendarDays size={16} strokeWidth={2.3} />
                </span>
                <input
                  type="date"
                  value={formSpecificDate}
                  onChange={(e) => setFormSpecificDate(e.target.value)}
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
                value={formStartTime}
                onChange={(e) => setFormStartTime(e.target.value)}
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
                value={formEndTime}
                onChange={(e) => setFormEndTime(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div style={{ ...styles.fieldCol, gridColumn: '1 / -1' }}>
            <label style={styles.label}>السبب (اختياري)</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Info size={16} strokeWidth={2.3} />
              </span>
              <input
                type="text"
                value={formReason}
                onChange={(e) => setFormReason(e.target.value)}
                style={styles.input}
                placeholder="مثال: استراحة غداء / مشوار خاص"
              />
            </div>
          </div>
        </div>
      </div>

      <div style={styles.addActions}>
        <button
          type="button"
          onClick={handleCreateTimeBlock}
          disabled={timeBlockActionLoadingId === 'tb-create'}
          {...getPressHandlers('create-time-block')}
          style={getPressableStyle(styles.primaryButton, 'create-time-block')}
        >
          <span style={styles.buttonContent}>
            <Plus size={16} strokeWidth={2.4} />
            <span>
              {timeBlockActionLoadingId === 'tb-create'
                ? 'جاري الإضافة...'
                : 'إضافة الفترة'}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={handleResetAddForm}
          {...getPressHandlers('reset-time-block-form')}
          style={getPressableStyle(styles.secondaryButton, 'reset-time-block-form')}
        >
          <span style={styles.buttonContent}>
            <X size={16} strokeWidth={2.4} />
            <span>إعادة تعيين</span>
          </span>
        </button>
      </div>
    </div>
  );
}

export default TimeBlockAddCard;
