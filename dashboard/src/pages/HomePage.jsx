import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import SummaryCards from '../components/SummaryCards';
import AppointmentsList from '../components/AppointmentsList';
import AppointmentTimelineBar from '../components/AppointmentTimelineBar';
import { pickCurrentAndUpcoming } from '../utils/appointmentTimeline';
import {
  appointmentListTitleForMetric,
  filterAppointmentsByMetric,
} from '../utils/homePageMetrics';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

const MOBILE_MAX = 900;

function HomePage({
  summary,
  appointments,
  onUpdateStatus,
  actionLoadingId,
  todayIsoDate,
  homeTimelineRoot = null,
}) {
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [timelineMode, setTimelineMode] = useState('current');
  const [focusedAppointmentId, setFocusedAppointmentId] = useState(null);
  const appointmentsSectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= MOBILE_MAX : false
  );

  

  

  const {
    elementRef: summaryRef,
    isVisible: isSummaryVisible,
  } = useRevealOnScroll({
    threshold: 0.14,
    rootMargin: '0px 0px -10% 0px',
  });

  const {
    elementRef: appointmentsRevealRef,
    isVisible: isAppointmentsVisible,
  } = useRevealOnScroll({
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px',
  });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= MOBILE_MAX);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const todayYmd = todayIsoDate || '';

  useEffect(() => {
    const { current, upcoming } = pickCurrentAndUpcoming(
      appointments,
      new Date(),
      todayYmd
    );

    if (current) setTimelineMode('current');
    else if (upcoming) setTimelineMode('upcoming');
    else setTimelineMode('current');
  }, [appointments, todayYmd]);

  const handleSelectMetric = (metricKey) => {
    setSelectedMetric(metricKey);

    requestAnimationFrame(() => {
      appointmentsSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const filteredAppointments = useMemo(
    () => filterAppointmentsByMetric(appointments, selectedMetric),
    [appointments, selectedMetric]
  );

  const scrollAndFocusAppointment = useCallback(
    (appointmentId, { doFocus = true } = {}) => {
      const inFiltered = filteredAppointments.some((a) => a.id === appointmentId);

      const run = () => {
        const el = document.getElementById(`appointment-card-${appointmentId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });

        if (doFocus) {
          setFocusedAppointmentId(appointmentId);
        }
      };

      if (!inFiltered) {
        setSelectedMetric('all');
        window.setTimeout(run, 80);
      } else {
        run();
      }
    },
    [filteredAppointments]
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

  const appointmentsTitle = useMemo(
    () => appointmentListTitleForMetric(selectedMetric),
    [selectedMetric]
  );

  const timelineProps = {
    appointments,
    todayYmd,
    mode: timelineMode,
    onModeChange: setTimelineMode,
    onActivateAppointment: handleTimelineActivate,
  };

  const {
  elementRef: headerRef,
  isVisible: isHeaderVisible,
} = useRevealOnScroll({
  threshold: 0.12,
  rootMargin: '0px 0px -8% 0px',
});

  return (
    <>
      {isMobile && homeTimelineRoot
  ? createPortal(
      <AppointmentTimelineBar {...timelineProps} mobileLayout="embedded" />,
      homeTimelineRoot
    )
  : null}

      <div
        ref={headerRef}
        className={`reveal-on-scroll ${isHeaderVisible ? 'is-visible' : ''}`}
        style={styles.sectionHeaderWrap}
      >
        <h2 style={styles.sectionHeader}>حركات اليوم</h2>
        <p style={styles.sectionSubHeader}>
          اضغط على أي بطاقة لعرض المواعيد الخاصة بها
        </p>
      </div>

      {!isMobile ? <AppointmentTimelineBar {...timelineProps} /> : null}

      <div
        ref={summaryRef}
        className={`reveal-on-scroll reveal-delay-2 ${
          isSummaryVisible ? 'is-visible' : ''
        }`}
      >
        <SummaryCards
          summary={summary}
          selectedMetric={selectedMetric}
          onSelectMetric={handleSelectMetric}
        />
      </div>

      <div
        ref={appointmentsRevealRef}
        className={`reveal-on-scroll reveal-delay-3 ${
          isAppointmentsVisible ? 'is-visible' : ''
        }`}
        style={styles.stackRelative}
      >
        <div
          ref={appointmentsSectionRef}
          style={{
            ...styles.appointmentsBlock,
            scrollMarginTop: 20,
            position: 'relative',
            zIndex: 2,
          }}
        >
          <AppointmentsList
            appointments={filteredAppointments}
            onUpdateStatus={onUpdateStatus}
            actionLoadingId={actionLoadingId}
            title={appointmentsTitle}
            emptyText="لا توجد مواعيد ضمن هذا التصنيف اليوم"
            focusedAppointmentId={focusedAppointmentId}
            onDismissFocus={() => setFocusedAppointmentId(null)}
          />
        </div>
      </div>
    </>
  );
}

const styles = {
  sectionHeaderWrap: {
    textAlign: 'center',
    marginBottom: '16px',
  },
  sectionHeader: {
    margin: 0,
    fontSize: '26px',
    fontWeight: 700,
    color: '#2a2018',
  },
  sectionSubHeader: {
    margin: '8px 0 0 0',
    color: '#6b5d52',
    fontSize: '14px',
    fontWeight: 500,
  },
  stackRelative: {
    position: 'relative',
    marginTop: '4px',
  },
  appointmentsBlock: {
    position: 'relative',
  },
};

export default HomePage;