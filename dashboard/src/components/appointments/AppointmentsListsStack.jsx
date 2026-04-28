import AppointmentsList from './AppointmentsList';
import styles from '../../styles/appointmentsPageStyles';

function AppointmentsListsStack({
  animateIn,
  listTab,
  hasPageFocus,
  todayHasFocusedAppointment,
  otherHasFocusedAppointment,
  filteredTodayAppointments,
  filteredOtherAppointments,
  onUpdateStatus,
  actionLoadingId,
  todayTitle,
  otherTitle,
  serviceFilter,
  focusedAppointmentId,
  focusedNotificationType,
  onDismissFocus,
  otherAppointmentsLoading,
}) {
  const focusOnThisList =
    (listTab === 'today' && todayHasFocusedAppointment) ||
    (listTab === 'other' && otherHasFocusedAppointment);

  const listWrapperStyle = {
    opacity: animateIn ? 1 : 0,
    transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
    transition: 'opacity 0.44s ease, transform 0.44s ease',
    position: 'relative',
    zIndex: hasPageFocus && focusOnThisList ? 1100 : 'auto',
    filter: 'none',
    pointerEvents: 'auto',
  };

  return (
    <div
      className="closures-tab-content"
      key={listTab}
      style={styles.listTabContentShell}
    >
      {listTab === 'today' ? (
        <div style={listWrapperStyle}>
          <AppointmentsList
            appointments={filteredTodayAppointments}
            onUpdateStatus={onUpdateStatus}
            actionLoadingId={actionLoadingId}
            title={todayTitle}
            emptyText={
              serviceFilter?.serviceName
                ? 'لا توجد مواعيد اليوم لهذه الخدمة حاليًا'
                : 'لا توجد مواعيد اليوم حاليًا'
            }
            focusedAppointmentId={
              todayHasFocusedAppointment ? focusedAppointmentId : null
            }
            focusedNotificationType={
              todayHasFocusedAppointment ? focusedNotificationType : null
            }
            onDismissFocus={onDismissFocus}
          />
        </div>
      ) : (
        <div style={listWrapperStyle}>
          {otherAppointmentsLoading && filteredOtherAppointments.length === 0 ? (
            <div style={styles.loadingBlock}>جاري تحميل الحجوزات الأخرى...</div>
          ) : (
            <AppointmentsList
              appointments={filteredOtherAppointments}
              onUpdateStatus={onUpdateStatus}
              actionLoadingId={actionLoadingId}
              title={otherTitle}
              emptyText={
                serviceFilter?.serviceName
                  ? 'لا توجد حجوزات أخرى لهذه الخدمة حاليًا'
                  : 'لا توجد حجوزات أخرى حاليًا'
              }
              focusedAppointmentId={
                otherHasFocusedAppointment ? focusedAppointmentId : null
              }
              focusedNotificationType={
                otherHasFocusedAppointment ? focusedNotificationType : null
              }
              onDismissFocus={onDismissFocus}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default AppointmentsListsStack;
