import {
  Scissors,
  Clock3,
  Plus,
  Minus,
  DollarSign,
  Sparkles,
  X,
} from 'lucide-react';
import styles from '../../styles/servicesPageStyles';

function ServicesFormCard({
  animateIn,
  serviceName,
  setServiceName,
  durationMinutes,
  setDurationMinutes,
  servicePrice,
  setServicePrice,
  getPressHandlers,
  getPressableStyle,
  increaseDuration,
  decreaseDuration,
  increasePrice,
  decreasePrice,
  handleSubmit,
  openConfirm,
}) {
  return (
    <div
      style={{
        ...styles.formCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div style={styles.formHeader}>
        <div style={styles.formTitleWrap}>
          <span style={styles.formTitleIcon}>
            <Sparkles size={18} strokeWidth={2.4} />
          </span>
          <h2 style={styles.formTitle}>إضافة خدمة جديدة</h2>
        </div>

        <p style={styles.formSubtitle}>
          أضف الخدمة مع مدتها وسعرها بطريقة مرتبة وواضحة
        </p>
      </div>

      <div style={styles.formGrid}>
        <div style={styles.fieldCol}>
          <label style={styles.labelCentered}>اسم الخدمة</label>
          <div style={styles.inputWrap}>
            <span style={styles.inputIcon}>
              <Scissors size={16} strokeWidth={2.3} />
            </span>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              style={styles.input}
              placeholder="مثال: قص شعر"
            />
          </div>
        </div>

        <div style={styles.fieldCol}>
          <label style={styles.labelCentered}>مدة الخدمة بالدقائق</label>
          <div style={styles.controlWrap}>
            <button
              type="button"
              onClick={decreaseDuration}
              {...getPressHandlers('minus-duration')}
              style={getPressableStyle(styles.adjustButton, 'minus-duration')}
            >
              <Minus size={18} strokeWidth={2.6} />
            </button>

            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <Clock3 size={16} strokeWidth={2.3} />
              </span>
              <input
                type="number"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                style={styles.input}
                placeholder="مثال: 30"
                min="1"
              />
            </div>

            <button
              type="button"
              onClick={increaseDuration}
              {...getPressHandlers('plus-duration')}
              style={getPressableStyle(styles.adjustButton, 'plus-duration')}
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
              onClick={decreasePrice}
              {...getPressHandlers('minus-price')}
              style={getPressableStyle(styles.adjustButton, 'minus-price')}
            >
              <Minus size={18} strokeWidth={2.6} />
            </button>

            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <DollarSign size={16} strokeWidth={2.3} />
              </span>
              <input
                type="number"
                value={servicePrice}
                onChange={(e) => setServicePrice(e.target.value)}
                style={styles.input}
                placeholder="مثال: 30"
                min="0"
              />
            </div>

            <button
              type="button"
              onClick={increasePrice}
              {...getPressHandlers('plus-price')}
              style={getPressableStyle(styles.adjustButton, 'plus-price')}
            >
              <Plus size={18} strokeWidth={2.6} />
            </button>
          </div>
        </div>
      </div>

      <div style={styles.formActions}>
        <button
          type="button"
          onClick={handleSubmit}
          {...getPressHandlers('create-service')}
          style={getPressableStyle(styles.primaryButton, 'create-service')}
        >
          <span style={styles.buttonContent}>
            <Plus size={16} strokeWidth={2.4} />
            <span>إضافة الخدمة</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            openConfirm({
              title: 'إعادة تعيين الحقول',
              message: 'هل تريد مسح جميع بيانات النموذج الحالي؟',
              actionType: 'reset',
              confirmText: 'إعادة التعيين',
            })
          }
          {...getPressHandlers('reset-service-form')}
          style={getPressableStyle(styles.secondaryButton, 'reset-service-form')}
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

export default ServicesFormCard;