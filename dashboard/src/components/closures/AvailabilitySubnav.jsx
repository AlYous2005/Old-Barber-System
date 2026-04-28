import { CalendarX, Clock } from 'lucide-react';
import styles from '../../styles/closuresPageStyles';

function AvailabilitySubnav({ mainTab, setMainTab, animateIn }) {
  return (
    <div
      style={{
        ...styles.availabilitySubnavWrap,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        transitionDelay: '0.04s',
      }}
    >
      <div style={styles.availabilitySubnav} role="tablist" aria-label="نوع إدارة التوفر">
        <button
          type="button"
          role="tab"
          aria-selected={mainTab === 'full_day'}
          onClick={() => setMainTab('full_day')}
          style={{
            ...styles.availabilitySubnavButton,
            ...(mainTab === 'full_day'
              ? styles.availabilitySubnavButtonActive
              : styles.availabilitySubnavButtonIdle),
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <CalendarX size={17} strokeWidth={2.2} />
            إغلاقات الأيام
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mainTab === 'time_blocks'}
          onClick={() => setMainTab('time_blocks')}
          style={{
            ...styles.availabilitySubnavButton,
            ...(mainTab === 'time_blocks'
              ? styles.availabilitySubnavButtonActive
              : styles.availabilitySubnavButtonIdle),
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={17} strokeWidth={2.2} />
            فترات عدم التوفر
          </span>
        </button>
      </div>
    </div>
  );
}

export default AvailabilitySubnav;
