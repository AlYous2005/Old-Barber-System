import { useMemo } from "react";

function useHomeTimelineProps(
  appointments,
  todayYmd,
  timelineMode,
  setTimelineMode,
  handleTimelineActivate,
) {
  return useMemo(
    () => ({
      appointments,
      todayYmd,
      mode: timelineMode,
      onModeChange: setTimelineMode,
      onActivateAppointment: handleTimelineActivate,
    }),
    [
      appointments,
      todayYmd,
      timelineMode,
      setTimelineMode,
      handleTimelineActivate,
    ],
  );
}

export default useHomeTimelineProps;