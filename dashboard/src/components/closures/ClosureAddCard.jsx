import { Info, Plus, CalendarDays, X } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function ClosureAddCard({
  animateIn,
  newClosureDate,
  setNewClosureDate,
  newClosureReason,
  setNewClosureReason,
  actionLoadingId,
  getPressHandlers,
  getPressableStyle,
  handleCreateClosure,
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
      }}
    >
      <div style={styles.addCardHeader}>
        <div style={styles.addCardTitleWrap}>
          <span style={styles.addCardIcon}>
            <Plus size={18} strokeWidth={2.5} />
          </span>
          <div>
            <h3 style={styles.addCardTitle}>إضافة يوم إغلاق</h3>
            <p style={styles.addCardSubtitle}>
              أضف تاريخ الإغلاق مع السبب بطريقة مرتبة وواضحة
            </p>
          </div>
        </div>
      </div>

      <div style={styles.formGrid}>
        <div style={styles.fieldCol}>
          <label style={styles.label}>تاريخ الإغلاق</label>
          <div style={styles.inputWrap}>
            <span style={styles.inputIcon}>
              <CalendarDays size={16} strokeWidth={2.3} />
            </span>
            <input
              type="date"
              value={newClosureDate}
              onChange={(e) => setNewClosureDate(e.target.value)}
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
              value={newClosureReason}
              onChange={(e) => setNewClosureReason(e.target.value)}
              style={styles.input}
              placeholder="مثال: إجازة خاصة / ظرف طارئ"
            />
          </div>
        </div>
      </div>

      <div style={styles.addActions}>
        <button
          type="button"
          onClick={handleCreateClosure}
          disabled={actionLoadingId === 'create'}
          {...getPressHandlers('create-closure')}
          style={getPressableStyle(styles.primaryButton, 'create-closure')}
        >
          <span style={styles.buttonContent}>
            <Plus size={16} strokeWidth={2.4} />
            <span>
              {actionLoadingId === 'create' ? 'جاري الإضافة...' : 'إضافة يوم الإغلاق'}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={handleResetAddForm}
          {...getPressHandlers('reset-closure-form')}
          style={getPressableStyle(styles.secondaryButton, 'reset-closure-form')}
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

export default ClosureAddCard;