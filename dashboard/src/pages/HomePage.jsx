import { useCallback, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import AppointmentTimelineBar from "../components/homepage/AppointmentTimelineBar";
import {
  appointmentListTitleForMetric,
  filterAppointmentsByMetric,
} from "../utils/homepage/homePageMetrics";
import useRevealOnScroll from "../hooks/homepage/useRevealOnScroll";
import SectionHeader from "../components/homepage/SectionHeader";
import useIsMobileBreakpoint from "../hooks/homepage/useIsMobileBreakpoint";
import HomeSummarySection from "../components/homepage/HomeSummarySection";
import HomeAppointmentsSection from "../components/homepage/HomeAppointmentsSection";
import useHomeTimelineMode from "../hooks/homepage/useHomeTimelineMode";
import useHomeAppointmentFocus from "../hooks/homepage/useHomeAppointmentFocus";
import useHomeTimelineProps from "../hooks/homepage/useHomeTimelineProps";
import styles from "../styles/homePageStyles";

function HomePage({
  summary,
  appointments,
  onUpdateStatus,
  actionLoadingId,
  todayIsoDate,
  homeTimelineRoot = null,
}) {
  const [selectedMetric, setSelectedMetric] = useState("all");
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

  const { timelineMode, setTimelineMode } = useHomeTimelineMode(
    appointments,
    todayYmd,
  );

  const handleSelectMetric = useCallback((metricKey) => {
    setSelectedMetric(metricKey);

    requestAnimationFrame(() => {
      appointmentsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, []);

  const filteredAppointments = useMemo(
    () => filterAppointmentsByMetric(appointments, selectedMetric),
    [appointments, selectedMetric],
  );

  const {
    focusedAppointmentId,
    dismissFocusedAppointment,
    handleTimelineActivate,
  } = useHomeAppointmentFocus(filteredAppointments, setSelectedMetric);

  const appointmentsTitle = useMemo(
    () => appointmentListTitleForMetric(selectedMetric),
    [selectedMetric],
  );

  const timelineProps = useHomeTimelineProps(
    appointments,
    todayYmd,
    timelineMode,
    setTimelineMode,
    handleTimelineActivate,
  );

  const { elementRef: headerRef, isVisible: isHeaderVisible } =
    useRevealOnScroll({
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    });

    const appointmentsBlockStyle = {
    ...styles.appointmentsBlock,
    scrollMarginTop: 28,
    position: "relative",
    zIndex: 2,
  };

  const visibleAppointmentsCount = filteredAppointments.length;

  const homeStatusLine = useMemo(() => {
    if (timelineMode === "current" && visibleAppointmentsCount > 0) {
      return `يوجد ${visibleAppointmentsCount} موعد ظاهر في هذا القسم`;
    }

    if (timelineMode === "upcoming" && visibleAppointmentsCount > 0) {
      return `الموعد القادم جاهز للمتابعة`;
    }

    return "تابع اليوم بسهولة من خلال البطاقات والخط الزمني";
  }, [timelineMode, visibleAppointmentsCount]);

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
        eyebrow="لوحة اليوم"
        title="حركات اليوم"
        subtitle="اضغط على أي بطاقة لعرض المواعيد الخاصة بها"
        statusText={homeStatusLine}
        badgeText={`${visibleAppointmentsCount} ظاهر`}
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
        onDismissFocus={dismissFocusedAppointment}
      />
    </>
  );
}



export default HomePage;
