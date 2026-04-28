import { useMemo, useState } from "react";
import styles from "../styles/appointmentsPageStyles";
import useAppointmentsPageData from "../hooks/appointments/useAppointmentsPageData";
import AppointmentsFilterBanner from "../components/appointments/AppointmentsFilterBanner";
import AppointmentsSectionIntro from "../components/appointments/AppointmentsSectionIntro";
import AppointmentsSubnav from "../components/appointments/AppointmentsSubnav";
import AppointmentsListsStack from "../components/appointments/AppointmentsListsStack";
import AppointmentsFocusOverlay from "../components/appointments/AppointmentsFocusOverlay";
function AppointmentsPage({
  appointments = [],
  otherAppointments = [],
  otherAppointmentsLoading = false,
  onUpdateStatus,
  actionLoadingId,
  serviceFilter,
  onClearServiceFilter,
  focusedAppointmentId = null,
  focusedNotificationType = null,
  onDismissFocus,
}) {
  const [userListTab, setUserListTab] = useState("today");

  const {
    animateIn,
    filteredTodayAppointments,
    filteredOtherAppointments,
    todayTitle,
    otherTitle,
    todayHasFocusedAppointment,
    otherHasFocusedAppointment,
    hasPageFocus,
  } = useAppointmentsPageData({
    appointments,
    otherAppointments,
    serviceFilter,
    focusedAppointmentId,
  });

  const listTab = useMemo(() => {
    if (focusedAppointmentId) {
      if (todayHasFocusedAppointment) return "today";
      if (otherHasFocusedAppointment) return "other";
    }
    return userListTab;
  }, [
    focusedAppointmentId,
    todayHasFocusedAppointment,
    otherHasFocusedAppointment,
    userListTab,
  ]);

  return (
    <>
      <AppointmentsFocusOverlay
        focusedAppointmentId={focusedAppointmentId}
        onDismissFocus={onDismissFocus}
      />

      <section style={styles.pageSection}>
        <AppointmentsFilterBanner
          serviceFilter={serviceFilter}
          hasPageFocus={hasPageFocus}
          animateIn={animateIn}
          onClearServiceFilter={onClearServiceFilter}
        />

        <AppointmentsSectionIntro
          hasPageFocus={hasPageFocus}
          animateIn={animateIn}
        />

        <AppointmentsSubnav
          listTab={listTab}
          setListTab={setUserListTab}
          animateIn={animateIn}
        />

        <AppointmentsListsStack
          listTab={listTab}
          animateIn={animateIn}
          hasPageFocus={hasPageFocus}
          todayHasFocusedAppointment={todayHasFocusedAppointment}
          otherHasFocusedAppointment={otherHasFocusedAppointment}
          filteredTodayAppointments={filteredTodayAppointments}
          filteredOtherAppointments={filteredOtherAppointments}
          onUpdateStatus={onUpdateStatus}
          actionLoadingId={actionLoadingId}
          todayTitle={todayTitle}
          otherTitle={otherTitle}
          serviceFilter={serviceFilter}
          focusedAppointmentId={focusedAppointmentId}
          focusedNotificationType={focusedNotificationType}
          onDismissFocus={onDismissFocus}
          otherAppointmentsLoading={otherAppointmentsLoading}
        />
      </section>
    </>
  );
}

export default AppointmentsPage;
