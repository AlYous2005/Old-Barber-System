import { CalendarDays } from 'lucide-react';
import styles from '../../styles/appointmentsPageStyles';

function AppointmentsSectionIntro({ hasPageFocus, animateIn }) {
  return (
    <div
      style={{
        ...styles.sectionIntro,
        opacity: hasPageFocus ? 0.45 : animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(14px)',
        transition:
          'opacity 0.42s ease, transform 0.42s ease, filter 0.32s ease',
        transitionDelay: '0.06s',
        filter: hasPageFocus ? 'blur(6px)' : 'none',
        pointerEvents: hasPageFocus ? 'none' : 'auto',
      }}
    >
      <div style={styles.sectionIntroItem}>
        <span style={styles.sectionIntroIcon}>
          <CalendarDays size={19} strokeWidth={2.4} />
        </span>
        <div>
          <h2 style={styles.sectionIntroTitle}>قسم المواعيد</h2>
          <p style={styles.sectionIntroText}>
            اختر عرض مواعيد اليوم أو الحجوزات الأخرى من الشريط أدناه، وإدارة الحالات
            مباشرة من القائمة النشطة.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AppointmentsSectionIntro;