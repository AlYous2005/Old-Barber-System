import { useEffect, useMemo, useState } from 'react';

function useAppointmentsPageData({
  appointments,
  otherAppointments,
  serviceFilter,
  focusedAppointmentId,
}) {
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 90);
    return () => clearTimeout(timer);
  }, []);

  const filteredTodayAppointments = useMemo(() => {
    if (!serviceFilter?.serviceId) return appointments;

    return appointments.filter(
      (item) => Number(item.serviceId) === Number(serviceFilter.serviceId)
    );
  }, [appointments, serviceFilter]);

  const filteredOtherAppointments = useMemo(() => {
    if (!serviceFilter?.serviceId) return otherAppointments;

    return otherAppointments.filter(
      (item) => Number(item.serviceId) === Number(serviceFilter.serviceId)
    );
  }, [otherAppointments, serviceFilter]);

  const todayTitle = serviceFilter?.serviceName
    ? `مواعيد اليوم - ${serviceFilter.serviceName}`
    : 'مواعيد اليوم';

  const otherTitle = serviceFilter?.serviceName
    ? `الحجوزات الأخرى - ${serviceFilter.serviceName}`
    : 'الحجوزات الأخرى';

  const todayHasFocusedAppointment = filteredTodayAppointments.some(
    (item) => Number(item.id) === Number(focusedAppointmentId)
  );

  const otherHasFocusedAppointment = filteredOtherAppointments.some(
    (item) => Number(item.id) === Number(focusedAppointmentId)
  );

  const hasPageFocus = Boolean(focusedAppointmentId);

  return {
    animateIn,
    filteredTodayAppointments,
    filteredOtherAppointments,
    todayTitle,
    otherTitle,
    todayHasFocusedAppointment,
    otherHasFocusedAppointment,
    hasPageFocus,
  };
}

export default useAppointmentsPageData;