import { useMemo, useState } from 'react';
import { pickCurrentAndUpcoming } from '../../utils/appointments/appointmentTimeline';

function useHomeTimelineMode(appointments, todayYmd) {
  const [requestedTimelineMode, setRequestedTimelineMode] = useState('current');

  const { current, upcoming } = useMemo(
    () => pickCurrentAndUpcoming(appointments, new Date(), todayYmd),
    [appointments, todayYmd]
  );

  const timelineMode = useMemo(() => {
    if (requestedTimelineMode === 'current' && current) return 'current';
    if (requestedTimelineMode === 'upcoming' && upcoming) return 'upcoming';

    if (current) return 'current';
    if (upcoming) return 'upcoming';

    return 'current';
  }, [requestedTimelineMode, current, upcoming]);

  return {
    timelineMode,
    setTimelineMode: setRequestedTimelineMode,
  };
}

export default useHomeTimelineMode;