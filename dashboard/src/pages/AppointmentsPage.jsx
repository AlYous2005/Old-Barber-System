import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Filter, X } from 'lucide-react';
import AppointmentsList from '../components/AppointmentsList';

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

  return (
    <>
      {focusedAppointmentId ? (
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
      ) : null}

      <section style={styles.pageSection}>
        {serviceFilter && (
              <div
                 style={{
                ...styles.filterBanner,
                opacity: hasPageFocus ? 0.45 : animateIn ? 1 : 0,
                transform: animateIn ? 'translateY(0)' : 'translateY(14px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease, filter 0.32s ease',
                filter: hasPageFocus ? 'blur(6px)' : 'none',
                pointerEvents: hasPageFocus ? 'none' : 'auto',
                }}
                   >
            <div style={styles.filterBannerContent}>
              <span style={styles.filterBannerIcon}>
                <Filter size={17} strokeWidth={2.4} />
              </span>

              <div style={styles.filterBannerTextWrap}>
                <h3 style={styles.filterBannerTitle}>فلترة حسب الخدمة</h3>
                <p style={styles.filterBannerText}>
                  يتم الآن عرض المواعيد المرتبطة بالخدمة:
                  <strong> {serviceFilter.serviceName}</strong>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearServiceFilter}
              style={styles.clearFilterButton}
            >
              <span style={styles.clearFilterButtonContent}>
                <X size={15} strokeWidth={2.5} />
                <span>إلغاء الفلترة</span>
              </span>
            </button>
          </div>
        )}

        <div
        style={{
        ...styles.sectionIntro,
        opacity: hasPageFocus ? 0.45 : animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(14px)',
        transition:
       'opacity 0.42s ease, transform 0.42s ease, filter 0.32s ease',
        transitionDelay: '0.06s',
        filter: hasPageFocus ? 'blur(6px)' : 'none',
       pointerEvents: hasPageFocus ? 'none' : 'auto',
         }}
         >
          <div style={styles.sectionIntroItem}>
            <span style={styles.sectionIntroIcon}>
              <CalendarDays size={19} strokeWidth={2.4} />
            </span>
            <div>
              <h2 style={styles.sectionIntroTitle}>قسم المواعيد</h2>
              <p style={styles.sectionIntroText}>
                متابعة مواعيد اليوم والحجوزات القادمة بنفس الأسلوب، مع إدارة الحالات مباشرة
              </p>
            </div>
          </div>
        </div>

        <div style={styles.sectionStack}>
          <div
  style={{
    opacity:
      hasPageFocus && !todayHasFocusedAppointment
        ? 0.4
        : animateIn
          ? 1
          : 0,
    transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
    transition:
      'opacity 0.44s ease, transform 0.44s ease, filter 0.32s ease',
    transitionDelay: '0.12s',
    position: 'relative',
    zIndex: todayHasFocusedAppointment ? 1100 : 'auto',
    filter: hasPageFocus && !todayHasFocusedAppointment ? 'blur(7px)' : 'none',
    pointerEvents:
      hasPageFocus && !todayHasFocusedAppointment ? 'none' : 'auto',
  }}
>
  <AppointmentsList
  appointments={filteredTodayAppointments}
  onUpdateStatus={onUpdateStatus}
  actionLoadingId={actionLoadingId}
  title={todayTitle}
  emptyText={
    serviceFilter?.serviceName
      ? 'لا توجد مواعيد اليوم لهذه الخدمة حاليًا'
      : 'لا توجد مواعيد اليوم حاليًا'
  }
  focusedAppointmentId={
    todayHasFocusedAppointment ? focusedAppointmentId : null
  }
  focusedNotificationType={
    todayHasFocusedAppointment ? focusedNotificationType : null
  }
  onDismissFocus={onDismissFocus}
/>
</div>

          <div
          style={{
          opacity:
           hasPageFocus && !otherHasFocusedAppointment
           ? 0.4
           : animateIn
          ? 1
          : 0,
            transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
            transition:
           'opacity 0.44s ease, transform 0.44s ease, filter 0.32s ease',
           transitionDelay: '0.18s',
           position: 'relative',
           zIndex: otherHasFocusedAppointment ? 1100 : 'auto',
           filter: hasPageFocus && !otherHasFocusedAppointment ? 'blur(7px)' : 'none',
           pointerEvents:
           hasPageFocus && !otherHasFocusedAppointment ? 'none' : 'auto',
            }}
             >
            {otherAppointmentsLoading && filteredOtherAppointments.length === 0 ? (
              <div style={styles.loadingBlock}>جاري تحميل الحجوزات الأخرى...</div>
            ) : (
              <AppointmentsList
  appointments={filteredOtherAppointments}
  onUpdateStatus={onUpdateStatus}
  actionLoadingId={actionLoadingId}
  title={otherTitle}
  emptyText={
    serviceFilter?.serviceName
      ? 'لا توجد حجوزات أخرى لهذه الخدمة حاليًا'
      : 'لا توجد حجوزات أخرى حاليًا'
  }
  focusedAppointmentId={
    otherHasFocusedAppointment ? focusedAppointmentId : null
  }
  focusedNotificationType={
    otherHasFocusedAppointment ? focusedNotificationType : null
  }
  onDismissFocus={onDismissFocus}
/>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const styles = {
  pageSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  filterBanner: {
    background: 'linear-gradient(135deg, #effcf3 0%, #dcfce7 100%)',
    border: '1px solid #b7efc5',
    borderRadius: '24px',
    padding: '16px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '14px',
    flexWrap: 'wrap',
    boxShadow: '0 10px 20px rgba(34,197,94,0.08)',
  },

  filterBannerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: 0,
  },

  filterBannerIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(22,163,74,0.18)',
  },

  filterBannerTextWrap: {
    minWidth: 0,
  },

  filterBannerTitle: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  filterBannerText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#166534',
    lineHeight: 1.7,
    wordBreak: 'break-word',
  },

  clearFilterButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: '#ffffff',
    color: '#5c4030',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(15,23,42,0.06)',
    borderColor: '#d8eadc',
  },

  clearFilterButtonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  sectionIntro: {
    background: '#ffffff',
    border: '1px solid #ecf0f2',
    borderRadius: '26px',
    padding: '18px 20px',
    boxShadow: '0 10px 20px rgba(15,23,42,0.05)',
  },

  sectionIntroItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  sectionIntroIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(20,83,45,0.16)',
  },

  sectionIntroTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
  },

  sectionIntroText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: 1.7,
  },

  sectionStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  loadingBlock: {
    textAlign: 'center',
    padding: '22px',
    borderRadius: '22px',
    background: '#f8fafc',
    color: '#475569',
    border: '1px dashed #dbe3ea',
  },
};

export default AppointmentsPage;