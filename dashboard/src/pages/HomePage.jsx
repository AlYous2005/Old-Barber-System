import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SummaryCards from "../components/SummaryCards";
import AppointmentTimelineBar from "../components/AppointmentTimelineBar";
import { pickCurrentAndUpcoming } from "../utils/appointmentTimeline";
import {
  appointmentListTitleForMetric,
  filterAppointmentsByMetric,
} from "../utils/homePageMetrics";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import SectionHeader from "../components/SectionHeader";
import useIsMobileBreakpoint from "../hooks/useIsMobileBreakpoint";
import HomeSummarySection from "../components/HomeSummarySection";
import HomeAppointmentsSection from "../components/HomeAppointmentsSection";
const MOBILE_MAX = 900;

function HomePage({
  summary,
  appointments,
  onUpdateStatus,
  actionLoadingId,
  todayIsoDate,
  homeTimelineRoot = null,
}) {
  const [selectedMetric, setSelectedMetric] = useState("all");
  const [timelineMode, setTimelineMode] = useState("current");
  const [focusedAppointmentId, setFocusedAppointmentId] = useState(null);
  const appointmentsSectionRef = useRef(null);

  const { elementRef: summaryRef, isVisible: isSummaryVisible } =
    useRevealOnScroll({
      threshold: 0.14,
      rootMargin: "0px 0px -10% 0px",
    });

  const {
    elementRef: appointmentsRevealRef,
    isVisible: isAppointmentsVisible,
  } = useRevealOnScroll({
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px",
  });

  const isMobile = useIsMobileBreakpoint(900);
  const todayYmd = todayIsoDate || "";

  useEffect(() => {
    const { current, upcoming } = pickCurrentAndUpcoming(
      appointments,
      new Date(),
      todayYmd,
    );

    if (current) setTimelineMode("current");
    else if (upcoming) setTimelineMode("upcoming");
    else setTimelineMode("current");
  }, [appointments, todayYmd]);

  const handleSelectMetric = (metricKey) => {
    setSelectedMetric(metricKey);

    requestAnimationFrame(() => {
      appointmentsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const filteredAppointments = useMemo(
    () => filterAppointmentsByMetric(appointments, selectedMetric),
    [appointments, selectedMetric],
  );

  const scrollAndFocusAppointment = useCallback(
    (appointmentId, { doFocus = true } = {}) => {
      const inFiltered = filteredAppointments.some(
        (a) => a.id === appointmentId,
      );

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
    [filteredAppointments],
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
    [scrollAndFocusAppointment],
  );

  const appointmentsTitle = useMemo(
    () => appointmentListTitleForMetric(selectedMetric),
    [selectedMetric],
  );

  const timelineProps = {
    appointments,
    todayYmd,
    mode: timelineMode,
    onModeChange: setTimelineMode,
    onActivateAppointment: handleTimelineActivate,
  };

  const { elementRef: headerRef, isVisible: isHeaderVisible } =
    useRevealOnScroll({
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    });

  const appointmentsBlockStyle = {
    ...styles.appointmentsBlock,
    scrollMarginTop: 20,
    position: "relative",
    zIndex: 2,
  };

  return (
    <>
      {isMobile && homeTimelineRoot
        ? createPortal(
            <AppointmentTimelineBar
              {...timelineProps}
              mobileLayout="embedded"
            />,
            homeTimelineRoot,
          )
        : null}

      <SectionHeader
        headerRef={headerRef}
        isVisible={isHeaderVisible}
        title="حركات اليوم"
        subtitle="اضغط على أي بطاقة لعرض المواعيد الخاصة بها"
        wrapStyle={styles.sectionHeaderWrap}
        titleStyle={styles.sectionHeader}
        subtitleStyle={styles.sectionSubHeader}
      />

      {!isMobile ? <AppointmentTimelineBar {...timelineProps} /> : null}

      <HomeSummarySection
        summaryRef={summaryRef}
        isVisible={isSummaryVisible}
        summary={summary}
        selectedMetric={selectedMetric}
        onSelectMetric={handleSelectMetric}
      />

      <HomeAppointmentsSection
        appointmentsRevealRef={appointmentsRevealRef}
        isVisible={isAppointmentsVisible}
        wrapperStyle={styles.stackRelative}
        appointmentsSectionRef={appointmentsSectionRef}
        appointmentsBlockStyle={appointmentsBlockStyle}
        appointments={filteredAppointments}
        onUpdateStatus={onUpdateStatus}
        actionLoadingId={actionLoadingId}
        title={appointmentsTitle}
        focusedAppointmentId={focusedAppointmentId}
        onDismissFocus={() => setFocusedAppointmentId(null)}
      />
    </>
  );
}

const styles = {
  sectionHeaderWrap: {
    textAlign: "center",
    marginBottom: "16px",
  },
  sectionHeader: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 700,
    color: "#2a2018",
  },
  sectionSubHeader: {
    margin: "8px 0 0 0",
    color: "#6b5d52",
    fontSize: "14px",
    fontWeight: 500,
  },
  stackRelative: {
    position: "relative",
    marginTop: "4px",
  },
  appointmentsBlock: {
    position: "relative",
  },
};

export default HomePage;
