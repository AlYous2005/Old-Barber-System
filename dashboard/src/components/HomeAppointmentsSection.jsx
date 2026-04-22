import AppointmentsList from './AppointmentsList';

function HomeAppointmentsSection({
  appointmentsRevealRef,
  isVisible,
  wrapperStyle,
  appointmentsSectionRef,
  appointmentsBlockStyle,
  appointments,
  onUpdateStatus,
  actionLoadingId,
  title,
  focusedAppointmentId,
  onDismissFocus,
}) {
  return (
    <div
      ref={appointmentsRevealRef}
      className={`reveal-on-scroll reveal-delay-3 ${
        isVisible ? 'is-visible' : ''
      }`}
      style={wrapperStyle}
    >
      <div
        ref={appointmentsSectionRef}
        style={appointmentsBlockStyle}
      >
        <AppointmentsList
          appointments={appointments}
          onUpdateStatus={onUpdateStatus}
          actionLoadingId={actionLoadingId}
          title={title}
          emptyText="لا توجد مواعيد ضمن هذا التصنيف اليوم"
          focusedAppointmentId={focusedAppointmentId}
          onDismissFocus={onDismissFocus}
        />
      </div>
    </div>
  );
}

export default HomeAppointmentsSection;