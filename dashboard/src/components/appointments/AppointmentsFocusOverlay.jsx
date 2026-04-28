function AppointmentsFocusOverlay({ focusedAppointmentId, onDismissFocus }) {
  if (!focusedAppointmentId) return null;

  return (
    <button
      type="button"
      aria-label="إغلاق التركيز على الموعد"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        border: 'none',
        padding: 0,
        margin: 0,
        cursor: 'pointer',
        background: 'rgba(28, 21, 16, 0.18)',
        opacity: 1,
        transition: 'opacity 0.32s ease, background 0.32s ease',
      }}
      onClick={() => onDismissFocus?.()}
    />
  );
}

export default AppointmentsFocusOverlay;