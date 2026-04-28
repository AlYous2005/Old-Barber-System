import { Package } from 'lucide-react';
import styles from '../../styles/servicesPageStyles';

function ServicesBanner({ animateIn }) {
  return (
    <div
      style={{
        ...styles.currentServicesBanner,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        transitionDelay: '0.08s',
      }}
    >
      <div style={styles.currentServicesBannerInner}>
        <span style={styles.currentServicesBannerIcon}>
          <Package size={19} strokeWidth={2.3} />
        </span>

        <div>
          <h3 style={styles.currentServicesBannerTitle}>الخدمات الحالية</h3>
          <p style={styles.currentServicesBannerText}>
            جميع الخدمات المتوفرة حالياً للحلاق مع المدة والسعر وخيارات الإدارة
          </p>
        </div>
      </div>
    </div>
  );
}

export default ServicesBanner;