import {
  CalendarDays,
  Pencil,
  CheckCircle2,
  XCircle,
  TimerReset,
} from 'lucide-react';
import styles from '../../styles/workingHoursPageStyles';
import { formatTime12Hour } from '../../utils/workingHours/workingHoursPageUtils';

function WorkingHoursDaysSection({
  loading,
  workingHours,
  animateIn,
  hoveredCardIndex,
  setHoveredCardIndex,
  actionLoadingDay,
  getPressHandlers,
  getPressableStyle,
  openEditModal,
  getDayName,
}) {
  if (loading) {
    return <div style={styles.infoText}>جاري تحميل ساعات العمل...</div>;
  }

  if (!workingHours || workingHours.length === 0) {
    return <div style={styles.emptyState}>لا توجد بيانات لساعات العمل حاليًا</div>;
  }

  return (
    <div style={styles.daysGrid}>
      {workingHours.map((day, index) => {
        const isHovered = hoveredCardIndex === index;
        const isBusy = actionLoadingDay === day.day_of_week;
        const isOpen = Boolean(day.is_active);

        return (
          <div
            key={day.day_of_week}
            style={{
              ...styles.dayCard,
              opacity: animateIn ? 1 : 0,
              transform: animateIn
                ? isHovered
                  ? 'translateY(-5px)'
                  : 'translateY(0)'
                : 'translateY(20px)',
              boxShadow: isHovered
                ? '0 16px 30px rgba(0,0,0,0.10)'
                : '0 8px 16px rgba(0,0,0,0.05)',
              transition:
                'opacity 0.42s ease, transform 0.42s ease, box-shadow 0.16s ease',
              transitionDelay: `${0.1 + index * 0.07}s`,
            }}
            onMouseEnter={() => setHoveredCardIndex(index)}
            onMouseLeave={() => setHoveredCardIndex(null)}
          >
            <div style={styles.dayCardTop}>
              <div style={styles.dayHeader}>
                <span style={styles.dayIconWrap}>
                  <CalendarDays size={18} strokeWidth={2.2} />
                </span>
                <h3 style={styles.dayName}>{getDayName(day.day_of_week)}</h3>
              </div>

              <span style={isOpen ? styles.openBadge : styles.closedBadge}>
                {isOpen ? (
                  <>
                    <CheckCircle2 size={15} strokeWidth={2.4} />
                    <span>مفتوح</span>
                  </>
                ) : (
                  <>
                    <XCircle size={15} strokeWidth={2.4} />
                    <span>مغلق</span>
                  </>
                )}
              </span>
            </div>

            <div style={styles.dayContent}>
              {!isOpen ? (
                <div style={styles.closedInfoBox}>
                  <span style={styles.closedInfoIcon}>
                    <TimerReset size={18} strokeWidth={2.3} />
                  </span>
                  <p style={styles.closedText}>هذا اليوم مغلق</p>
                </div>
              ) : (
                <div style={styles.hoursInfoBox}>
                  <div style={styles.hoursRow}>
                    <span style={styles.hoursLabel}>من</span>
                    <span style={styles.hoursValue}>
                      {formatTime12Hour(day.start_time)}
                    </span>
                  </div>

                  <div style={styles.hoursDivider} />

                  <div style={styles.hoursRow}>
                    <span style={styles.hoursLabel}>إلى</span>
                    <span style={styles.hoursValue}>
                      {formatTime12Hour(day.end_time)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div style={styles.cardActions}>
              <button
                type="button"
                onClick={() => openEditModal(day)}
                disabled={isBusy}
                {...getPressHandlers(`edit-working-hours-${day.day_of_week}`)}
                style={getPressableStyle(
                  styles.editButton,
                  `edit-working-hours-${day.day_of_week}`
                )}
              >
                <span style={styles.buttonContent}>
                  <Pencil size={15} strokeWidth={2.4} />
                  <span>{isBusy ? 'جاري التنفيذ...' : 'تعديل'}</span>
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default WorkingHoursDaysSection;