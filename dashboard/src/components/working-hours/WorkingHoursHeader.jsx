import { Clock3 } from 'lucide-react';
import styles from '../../styles/workingHoursPageStyles';

function WorkingHoursHeader({ animateIn }) {
  return (
    <div
      style={{
        ...styles.headerRow,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div style={styles.titleWrap}>
        <span style={styles.titleIconWrap}>
          <Clock3 size={20} strokeWidth={2.4} />
        </span>
        <h2 style={styles.sectionTitle}>ساعات العمل الأسبوعية</h2>
      </div>
    </div>
  );
}

export default WorkingHoursHeader;