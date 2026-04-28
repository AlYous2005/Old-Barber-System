import {
  CalendarDays,
  UserRound,
  Scissors,
  Clock3,
} from 'lucide-react';
import styles from '../../styles/achievementsSummaryStyles';
import {
  formatTime12Hour,
  statusBadgeStyle,
  STATUS_LABELS,
} from '../../utils/achievements/achievementsSummaryUtils';

function AchievementsAppointmentsSection({ appointments, contentVisible }) {
  return (
    <section style={styles.listSection}>
      <div style={styles.listHead}>
        <CalendarDays size={22} strokeWidth={2.3} color="#7a523c" />
        <h3 style={styles.listTitle}>المواعيد المطابقة للفلتر</h3>
        <span style={styles.listCount}>{appointments.length}</span>
      </div>

      {appointments.length === 0 ? (
        <div
          style={{
            ...styles.emptyState,
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.45s ease 0.2s, transform 0.45s ease 0.2s',
          }}
        >
          <CalendarDays size={40} strokeWidth={1.8} color="#94a3b8" />
          <p style={styles.emptyTitle}>لا توجد مواعيد ضمن هذا الاختيار</p>
          <p style={styles.emptySub}>جرّب تغيير الفترة أو حالة الموعد</p>
        </div>
      ) : (
        <div style={styles.listWrap}>
          {appointments.map((a, index) => (
            <div
              key={a.id}
              style={{
                ...styles.row,
                opacity: contentVisible ? 1 : 0,
                transform: contentVisible ? 'translateY(0)' : 'translateY(10px)',
                transition:
                  'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                transitionDelay: contentVisible ? `${0.06 + index * 0.045}s` : '0s',
              }}
            >
              <div style={styles.rowMain}>
                <span style={styles.rowName}>
                  <UserRound size={16} strokeWidth={2.2} />
                  {a.customerName}
                </span>

                <span style={styles.rowService}>
                  <Scissors size={15} strokeWidth={2.2} />
                  {a.serviceName}
                </span>
              </div>

              <div style={styles.rowMeta}>
                <span style={styles.rowDate}>
                  <CalendarDays size={14} />
                  {a.appointmentDate}
                </span>

                <span style={styles.rowTime}>
                  <Clock3 size={14} />
                  {formatTime12Hour(a.appointmentStart)}
                </span>

                <span
                  style={{
                    ...styles.statusBadge,
                    ...statusBadgeStyle(a.status),
                  }}
                >
                  {STATUS_LABELS[a.status] || a.status}
                </span>

                <span style={styles.price}>
                  ₪ {Number(a.servicePrice || 0).toFixed(0)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AchievementsAppointmentsSection;