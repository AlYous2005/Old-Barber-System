import { CalendarClock } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function ClosuresHeader({ animateIn }) {
  return (
    <div
      style={{
        ...styles.headerRow,
        flexDirection: 'column',
        alignItems: 'center',
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div style={styles.titleWrap}>
        <span style={styles.titleIconWrap}>
          <CalendarClock size={20} strokeWidth={2.4} />
        </span>
        <h2 style={styles.sectionTitle}>التوفر والإغلاقات</h2>
      </div>
      <p style={styles.sectionSubtitle}>
        أدِر يوم الإجازة الكامل أو فترات عدم التوفر داخل ساعات الدوام — بوضوح وبأسلوب
        واحد.
      </p>
    </div>
  );
}

export default ClosuresHeader;
