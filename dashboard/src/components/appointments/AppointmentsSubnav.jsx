import { CalendarDays, CalendarRange } from 'lucide-react';
import styles from '../../styles/appointmentsPageStyles';

function AppointmentsSubnav({ listTab, setListTab, animateIn }) {
  return (
    <div
      style={{
        ...styles.appointmentsSubnavWrap,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        transitionDelay: '0.04s',
      }}
    >
      <div
        style={styles.appointmentsSubnav}
        role="tablist"
        aria-label="عرض قوائم المواعيد"
      >
        <button
          type="button"
          role="tab"
          aria-selected={listTab === 'today'}
          onClick={() => setListTab('today')}
          style={{
            ...styles.appointmentsSubnavButton,
            ...(listTab === 'today'
              ? styles.appointmentsSubnavButtonActive
              : styles.appointmentsSubnavButtonIdle),
          }}
        >
          <span
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <CalendarDays size={17} strokeWidth={2.2} />
            مواعيد اليوم
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={listTab === 'other'}
          onClick={() => setListTab('other')}
          style={{
            ...styles.appointmentsSubnavButton,
            ...(listTab === 'other'
              ? styles.appointmentsSubnavButtonActive
              : styles.appointmentsSubnavButtonIdle),
          }}
        >
          <span
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <CalendarRange size={17} strokeWidth={2.2} />
            حجوزات أخرى
          </span>
        </button>
      </div>
    </div>
  );
}

export default AppointmentsSubnav;
