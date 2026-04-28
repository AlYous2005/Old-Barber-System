import { useCallback, useState } from "react";

function useHomeAppointmentFocus(filteredAppointments, setSelectedMetric) {
  const [focusedAppointmentId, setFocusedAppointmentId] = useState(null);

  const dismissFocusedAppointment = useCallback(() => {
    setFocusedAppointmentId(null);
  }, []);

  const scrollAndFocusAppointment = useCallback(
    (appointmentId, { doFocus = true } = {}) => {
      const inFiltered = filteredAppointments.some((a) => a.id === appointmentId);

      const run = () => {
        const el = document.getElementById(`appointment-card-${appointmentId}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });

        if (doFocus) {
          setFocusedAppointmentId(appointmentId);
        }
      };

      if (!inFiltered) {
        setSelectedMetric("all");
        window.setTimeout(run, 80);
      } else {
        run();
      }
    },
    [filteredAppointments, setSelectedMetric]
  );

  const handleTimelineActivate = useCallback(
    (appointmentId, opts = {}) => {
      const { scroll = true, focus = true } = opts;

      if (scroll) {
        scrollAndFocusAppointment(appointmentId, { doFocus: focus });
      } else if (focus) {
        setFocusedAppointmentId(appointmentId);
      }
    },
    [scrollAndFocusAppointment]
  );

  return {
    focusedAppointmentId,
    dismissFocusedAppointment,
    scrollAndFocusAppointment,
    handleTimelineActivate,
  };
}

export default useHomeAppointmentFocus;