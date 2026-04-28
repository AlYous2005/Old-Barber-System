import { Filter, X } from 'lucide-react';
import styles from '../../styles/appointmentsPageStyles';

function AppointmentsFilterBanner({
  serviceFilter,
  hasPageFocus,
  animateIn,
  onClearServiceFilter,
}) {
  if (!serviceFilter) return null;

  return (
    <div
      style={{
        ...styles.filterBanner,
        opacity: hasPageFocus ? 0.45 : animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(14px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease, filter 0.32s ease',
        filter: hasPageFocus ? 'blur(6px)' : 'none',
        pointerEvents: hasPageFocus ? 'none' : 'auto',
      }}
    >
      <div style={styles.filterBannerContent}>
        <span style={styles.filterBannerIcon}>
          <Filter size={17} strokeWidth={2.4} />
        </span>

        <div style={styles.filterBannerTextWrap}>
          <h3 style={styles.filterBannerTitle}>فلترة حسب الخدمة</h3>
          <p style={styles.filterBannerText}>
            يتم الآن عرض المواعيد المرتبطة بالخدمة:
            <strong> {serviceFilter.serviceName}</strong>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClearServiceFilter}
        style={styles.clearFilterButton}
      >
        <span style={styles.clearFilterButtonContent}>
          <X size={15} strokeWidth={2.5} />
          <span>إلغاء الفلترة</span>
        </span>
      </button>
    </div>
  );
}

export default AppointmentsFilterBanner;