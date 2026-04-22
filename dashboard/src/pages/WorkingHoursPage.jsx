import { useEffect, useState } from 'react';
import {
  Clock3,
  CalendarDays,
  Pencil,
  Save,
  X,
  CheckCircle2,
  XCircle,
  TimerReset,
} from 'lucide-react';
import PageFeedbackAlerts from '../components/PageFeedbackAlerts';


function WorkingHoursPage({
  workingHours,
  loading,
  onUpdateWorkingHours,
  actionLoadingDay,
}) {
  const [animateIn, setAnimateIn] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [isMobile, setIsMobile] = useState(
  typeof window !== 'undefined' ? window.innerWidth <= 640 : false
);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editDayOfWeek, setEditDayOfWeek] = useState(null);
  const [editStartTime, setEditStartTime] = useState('');
  const [editEndTime, setEditEndTime] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 80);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 640);
  };

  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);
   const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditDayOfWeek(null);
    setEditStartTime('');
    setEditEndTime('');
    setEditIsActive(true);
  };
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isEditModalOpen) {
        closeEditModal();
      }
    };

    if (!isEditModalOpen) return;

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditModalOpen]);

  const getPressHandlers = (buttonKey) => ({
    onMouseDown: () => setPressedButton(buttonKey),
    onMouseUp: () => setPressedButton(null),
    onMouseEnter: () => setHoveredButton(buttonKey),
    onMouseLeave: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
    onTouchStart: () => setPressedButton(buttonKey),
    onTouchEnd: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
  });

  const getPressableStyle = (baseStyle, buttonKey) => ({
    ...baseStyle,
    transition: 'transform 0.1s ease, box-shadow 0.12s ease, opacity 0.12s ease',
    transform:
      pressedButton === buttonKey
        ? 'translateY(3px)'
        : hoveredButton === buttonKey
          ? 'translateY(-2px)'
          : 'translateY(0)',
    boxShadow:
      pressedButton === buttonKey
        ? '0 4px 10px rgba(0,0,0,0.14)'
        : hoveredButton === buttonKey
          ? '0 14px 24px rgba(0,0,0,0.10)'
          : baseStyle.boxShadow || '0 8px 18px rgba(0,0,0,0.08)',
    opacity: hoveredButton === buttonKey ? 0.98 : 1,
  });

  const dayNamesByNumber = {
    0: 'الأحد',
    1: 'الإثنين',
    2: 'الثلاثاء',
    3: 'الأربعاء',
    4: 'الخميس',
    5: 'الجمعة',
    6: 'السبت',
  };

  const dayNamesByString = {
    sunday: 'الأحد',
    monday: 'الإثنين',
    tuesday: 'الثلاثاء',
    wednesday: 'الأربعاء',
    thursday: 'الخميس',
    friday: 'الجمعة',
    saturday: 'السبت',
  };

  const getDayName = (dayOfWeek) => {
    if (dayOfWeek === null || dayOfWeek === undefined) return 'غير معروف';

    if (typeof dayOfWeek === 'number' || /^[0-6]$/.test(String(dayOfWeek))) {
      return dayNamesByNumber[String(dayOfWeek)] || String(dayOfWeek);
    }

    return dayNamesByString[String(dayOfWeek).toLowerCase()] || String(dayOfWeek);
  };

  const openEditModal = (day) => {
    setSuccessMessage('');
    setErrorMessage('');

    setEditDayOfWeek(day.day_of_week);
    setEditStartTime(normalizeTimeForInput(day.start_time));
    setEditEndTime(normalizeTimeForInput(day.end_time));
    setEditIsActive(Boolean(day.is_active));
    setIsEditModalOpen(true);
  };

  const handleDayStatusToggle = async () => {
    if (!editIsActive) {
      setEditIsActive(true);
      setErrorMessage('');
      return;
    }

    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (editDayOfWeek === null || editDayOfWeek === undefined) {
        setErrorMessage('تعذر تحديد اليوم المطلوب تعديله');
        return;
      }

      await onUpdateWorkingHours(editDayOfWeek, { is_active: false });
      setSuccessMessage('تم حفظ حالة الإغلاق لليوم بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update day closed state error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء حفظ حالة اليوم');
    }
  };

  const handleSaveEdit = async () => {
    try {
      setSuccessMessage('');
      setErrorMessage('');

      if (editDayOfWeek === null || editDayOfWeek === undefined) {
        setErrorMessage('تعذر تحديد اليوم المطلوب تعديله');
        return;
      }

      if (editIsActive) {
        if (!editStartTime || !editEndTime) {
          setErrorMessage('يرجى إدخال وقت البداية ووقت النهاية');
          return;
        }

        if (editStartTime >= editEndTime) {
          setErrorMessage('يجب أن يكون وقت البداية قبل وقت النهاية');
          return;
        }
      }

      const updates = editIsActive
        ? {
            is_active: true,
            start_time: normalizeTimeForDb(editStartTime),
            end_time: normalizeTimeForDb(editEndTime),
          }
        : {
            is_active: false,
            
          };

      await onUpdateWorkingHours(editDayOfWeek, updates);

      setSuccessMessage('تم تعديل ساعات العمل بنجاح');
      closeEditModal();
    } catch (error) {
      console.error('Update working hours error:', error);
      setErrorMessage(error?.message || 'حدث خطأ أثناء تعديل ساعات العمل');
    }
  };

  return (
    <section
      style={{
        ...styles.sectionCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div
        style={{
          ...styles.headerRow,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.45s ease, transform 0.45s ease',
        }}
      >
        <div style={styles.titleWrap}>
          <span style={styles.titleIconWrap}>
            <Clock3 size={20} strokeWidth={2.4} />
          </span>
          <h2 style={styles.sectionTitle}>ساعات العمل الأسبوعية</h2>
        </div>
      </div>

      <PageFeedbackAlerts successMessage={successMessage} errorMessage={errorMessage} />

      {loading ? (
        <div style={styles.infoText}>جاري تحميل ساعات العمل...</div>
      ) : !workingHours || workingHours.length === 0 ? (
        <div style={styles.emptyState}>لا توجد بيانات لساعات العمل حاليًا</div>
      ) : (
        <div style={styles.daysGrid}>
          {workingHours.map((day, index) => {
            const isHovered = hoveredCardIndex === index;
            const isBusy = actionLoadingDay === day.day_of_week;
            const isOpen = Boolean(day.is_active);

            return (
              <div
                key={day.day_of_week}
                style={{
                  ...styles.dayCard,
                  opacity: animateIn ? 1 : 0,
                  transform: animateIn
                    ? isHovered
                      ? 'translateY(-5px)'
                      : 'translateY(0)'
                    : 'translateY(20px)',
                  boxShadow: isHovered
                    ? '0 16px 30px rgba(0,0,0,0.10)'
                    : '0 8px 16px rgba(0,0,0,0.05)',
                  transition:
                    'opacity 0.42s ease, transform 0.42s ease, box-shadow 0.16s ease',
                  transitionDelay: `${0.1 + index * 0.07}s`,
                }}
                onMouseEnter={() => setHoveredCardIndex(index)}
                onMouseLeave={() => setHoveredCardIndex(null)}
              >
                <div style={styles.dayCardTop}>
                  <div style={styles.dayHeader}>
                    <span style={styles.dayIconWrap}>
                      <CalendarDays size={18} strokeWidth={2.2} />
                    </span>
                    <h3 style={styles.dayName}>{getDayName(day.day_of_week)}</h3>
                  </div>

                  <span style={isOpen ? styles.openBadge : styles.closedBadge}>
                    {isOpen ? (
                      <>
                        <CheckCircle2 size={15} strokeWidth={2.4} />
                        <span>مفتوح</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={15} strokeWidth={2.4} />
                        <span>مغلق</span>
                      </>
                    )}
                  </span>
                </div>

                <div style={styles.dayContent}>
                  {!isOpen ? (
                    <div style={styles.closedInfoBox}>
                      <span style={styles.closedInfoIcon}>
                        <TimerReset size={18} strokeWidth={2.3} />
                      </span>
                      <p style={styles.closedText}>هذا اليوم مغلق</p>
                    </div>
                  ) : (
                    <div style={styles.hoursInfoBox}>
                      <div style={styles.hoursRow}>
                        <span style={styles.hoursLabel}>من</span>
                        <span style={styles.hoursValue}>
                          {formatTime12Hour(day.start_time)}
                        </span>
                      </div>

                      <div style={styles.hoursDivider} />

                      <div style={styles.hoursRow}>
                        <span style={styles.hoursLabel}>إلى</span>
                        <span style={styles.hoursValue}>
                          {formatTime12Hour(day.end_time)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div style={styles.cardActions}>
                  <button
                    type="button"
                    onClick={() => openEditModal(day)}
                    disabled={isBusy}
                    {...getPressHandlers(`edit-working-hours-${day.day_of_week}`)}
                    style={getPressableStyle(
                      styles.editButton,
                      `edit-working-hours-${day.day_of_week}`
                    )}
                  >
                    <span style={styles.buttonContent}>
                      <Pencil size={15} strokeWidth={2.4} />
                      <span>{isBusy ? 'جاري التنفيذ...' : 'تعديل'}</span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isEditModalOpen && (
        <div style={styles.modalOverlay} onMouseDown={closeEditModal}>
          <div
  style={{
    ...styles.modalCard,
    ...(isMobile ? styles.modalCardMobile : {}),
  }}
  onMouseDown={(e) => e.stopPropagation()}
>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitleWrap}>
                <span style={styles.modalTitleIcon}>
                  <Pencil size={17} strokeWidth={2.4} />
                </span>
                <div>
                  <h3 style={styles.modalTitle}>تعديل ساعات العمل</h3>
                  <p style={styles.modalSubtitle}>{getDayName(editDayOfWeek)}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                style={styles.modalCloseButton}
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            <div style={styles.modalBody}>
              <div
  style={{
    ...styles.toggleCard,
    ...(isMobile ? styles.toggleCardMobile : {}),
  }}
>
  <div
    style={{
      ...styles.toggleLeftSection,
      ...(isMobile ? styles.toggleLeftSectionMobile : {}),
    }}
  >
    <div style={styles.toggleTextWrap}>
      <h4 style={styles.toggleTitle}>حالة اليوم</h4>

      {!isMobile && (
        <p style={styles.toggleSubTitle}>
          يمكنك تعديل حالة اليوم مباشرة وفتح اليوم أو إغلاقه حسب الحاجة
        </p>
      )}
    </div>

    <div
      style={{
        ...styles.currentStatusRow,
        ...(isMobile ? styles.currentStatusRowMobile : {}),
      }}
    >
     
      <span style={editIsActive ? styles.openBadgeLarge : styles.closedBadgeLarge}>
        {editIsActive ? (
          <>
            <CheckCircle2 size={15} strokeWidth={2.4} />
            <span>مفتوح</span>
          </>
        ) : (
          <>
            <XCircle size={15} strokeWidth={2.4} />
            <span>مغلق</span>
          </>
        )}
      </span>
    </div>
  </div>

  <button
    type="button"
    onClick={handleDayStatusToggle}
    disabled={actionLoadingDay === editDayOfWeek}
    {...getPressHandlers('toggle-day-status')}
    style={getPressableStyle(
      {
        ...(editIsActive ? styles.closedToggle : styles.openToggle),
        ...(isMobile ? styles.statusToggleMobile : {}),
        ...(actionLoadingDay === editDayOfWeek ? { opacity: 0.65, cursor: 'not-allowed' } : {}),
      },
      'toggle-day-status'
    )}
  >
    {editIsActive ? (
      <>
        <XCircle size={16} strokeWidth={2.4} />
        <span>تعديل الحالة إلى مغلق</span>
      </>
    ) : (
      <>
        <CheckCircle2 size={16} strokeWidth={2.4} />
        <span>تعديل الحالة إلى مفتوح</span>
      </>
    )}
  </button>
</div>

              {editIsActive ? (
                <div style={styles.timeGrid}>
                  <div style={styles.fieldCol}>
                    <label style={styles.label}>وقت البداية</label>
                    <div style={styles.inputWrap}>
                      <span style={styles.inputIcon}>
                        <Clock3 size={16} strokeWidth={2.3} />
                      </span>
                      <input
                        type="time"
                        value={editStartTime}
                        onChange={(e) => setEditStartTime(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div style={styles.fieldCol}>
                    <label style={styles.label}>وقت النهاية</label>
                    <div style={styles.inputWrap}>
                      <span style={styles.inputIcon}>
                        <Clock3 size={16} strokeWidth={2.3} />
                      </span>
                      <input
                        type="time"
                        value={editEndTime}
                        onChange={(e) => setEditEndTime(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div style={styles.closedHintBox}>
                  <span style={styles.closedHintIcon}>
                    <TimerReset size={18} strokeWidth={2.3} />
                  </span>
                  <p style={styles.closedHintText}>
                    عند حفظ التعديلات سيتم اعتبار هذا اليوم مغلقًا ولن تظهر له ساعات عمل
                  </p>
                </div>
              )}
            </div>

            <div
  style={{
    ...styles.modalActions,
    ...(isMobile ? styles.modalActionsMobile : {}),
  }}
>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={
                  actionLoadingDay === editDayOfWeek || !editIsActive
                }
                {...getPressHandlers('save-working-hours')}
                style={getPressableStyle(styles.primaryButton, 'save-working-hours')}
              >
                <span style={styles.buttonContent}>
                  <Save size={16} strokeWidth={2.4} />
                  <span>
                    {actionLoadingDay === editDayOfWeek
                      ? 'جاري الحفظ...'
                      : 'حفظ التعديلات'}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={closeEditModal}
                {...getPressHandlers('cancel-working-hours')}
                style={getPressableStyle(
                  styles.secondaryButton,
                  'cancel-working-hours'
                )}
              >
                <span style={styles.buttonContent}>
                  <X size={16} strokeWidth={2.4} />
                  <span>إلغاء</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function normalizeTimeForInput(time) {
  if (!time) return '';
  return String(time).slice(0, 5);
}

function normalizeTimeForDb(time) {
  if (!time) return null;
  return time.length === 5 ? `${time}:00` : time;
}

function formatTime12Hour(time) {
  if (!time) return '--:--';

  const cleanTime = String(time).slice(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(':');

  let hour = Number(hourStr);
  const minute = minuteStr;
  const period = hour >= 12 ? 'PM' : 'AM';

  hour = hour % 12;
  if (hour === 0) hour = 12;

  return `${hour}:${minute} ${period}`;
}

const styles = {
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '28px',
    padding: '26px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
  },

  headerRow: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },

  titleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#f3fbf6',
    border: '1px solid #d8ede0',
    borderRadius: '16px',
    padding: '10px 16px',
  },

  titleIconWrap: {
    width: '36px',
    height: '36px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
  },

  sectionTitle: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#111827',
  },

  infoText: {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '20px',
    background: '#f8fafc',
    color: '#475569',
  },

  emptyState: {
    textAlign: 'center',
    padding: '22px',
    borderRadius: '20px',
    background: '#f9fafb',
    border: '1px dashed #dbe3ea',
    color: '#6b7280',
    fontSize: '15px',
  },

  daysGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  dayCard: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '18px',
    border: '1px solid #edf1f3',
  },

  dayCardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },

  dayHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  dayIconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  dayName: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
  },

  openBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
    color: '#166534',
    border: '1px solid #86efac',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  closedBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    color: '#991b1b',
    border: '1px solid #fca5a5',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  dayContent: {
    marginBottom: '16px',
  },

  hoursInfoBox: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '18px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  hoursRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },

  hoursLabel: {
    fontSize: '14px',
    color: '#4b5563',
    fontWeight: 'bold',
  },

  hoursValue: {
    fontSize: '16px',
    color: '#111827',
    fontWeight: 'bold',
  },

  hoursDivider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #dcefe2, transparent)',
  },

  closedInfoBox: {
    background: 'linear-gradient(180deg, #fff7f7 0%, #fef2f2 100%)',
    border: '1px solid #f8d3d3',
    borderRadius: '18px',
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    textAlign: 'center',
  },

  closedInfoIcon: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
  },

  closedText: {
    margin: 0,
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#991b1b',
  },

  cardActions: {
    display: 'flex',
    justifyContent: 'center',
  },

  editButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(37,99,235,0.18)',
    minHeight: '46px',
  },

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.38)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 2000,
  },

  modalCard: {
    width: '100%',
    maxWidth: '620px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '22px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '18px',
  },

  modalTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  modalTitleIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  modalTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
  },

  modalSubtitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
  },

  modalCloseButton: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    border: '1px solid #e7ece9',
    background: '#ffffff',
    color: '#374151',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalBody: {
    display: 'grid',
    gap: '18px',
  },

  toggleCard: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '22px',
    padding: '18px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },

  toggleTextWrap: {
  textAlign: 'center',
  width: '100%',
},

  toggleTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#111827',
  },

  toggleSubTitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: 1.7,
  },

  openToggle: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(22,163,74,0.18)',
    minHeight: '46px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  closedToggle: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(239,68,68,0.18)',
    minHeight: '46px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  timeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
  },

  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },

  label: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
    margin: 0,
    textAlign: 'center',
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    background: '#ffffff',
    border: '1px solid #e4ece7',
    borderRadius: '18px',
    minHeight: '54px',
    boxSizing: 'border-box',
    width: '100%',
  },

  inputIcon: {
    width: '42px',
    minWidth: '42px',
    height: '42px',
    marginRight: '8px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  input: {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    padding: '0 14px',
    fontSize: '15px',
    color: '#111827',
    fontFamily: 'inherit',
  },

  closedHintBox: {
    background: 'linear-gradient(180deg, #fff7f7 0%, #fef2f2 100%)',
    border: '1px solid #f8d3d3',
    borderRadius: '20px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  closedHintIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
  },

  closedHintText: {
    margin: 0,
    fontSize: '14px',
    color: '#991b1b',
    lineHeight: 1.7,
  },

  modalActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '22px',
  },

  primaryButton: {
    border: 'none',
    borderRadius: '16px',
    padding: '13px 18px',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 12px 20px rgba(20,83,45,0.18)',
    minHeight: '48px',
  },

  secondaryButton: {
    border: '1px solid #e5ebe7',
    borderRadius: '16px',
    padding: '13px 18px',
    background: '#ffffff',
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 8px 16px rgba(15,23,42,0.05)',
    minHeight: '48px',
  },
  toggleLeftSection: {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: 0,
  flex: 1,
  alignItems: 'center',
  textAlign: 'center',
},

currentStatusRow: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  flexWrap: 'wrap',
  width: '100%',
},

openBadgeLarge: {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '9px 14px',
  borderRadius: '999px',
  background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
  color: '#166534',
  border: '1px solid #86efac',
  fontSize: '13px',
  fontWeight: 'bold',
},

closedBadgeLarge: {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '9px 14px',
  borderRadius: '999px',
  background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
  color: '#991b1b',
  border: '1px solid #fca5a5',
  fontSize: '13px',
  fontWeight: 'bold',
},

toggleCardMobile: {
  flexDirection: 'column',
  alignItems: 'stretch',
},

toggleLeftSectionMobile: {
  width: '100%',
},

currentStatusRowMobile: {
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
},

statusToggleMobile: {
  width: '100%',
  justifyContent: 'center',
},

modalCardMobile: {
  maxWidth: '100%',
  padding: '16px',
  borderRadius: '22px',
},

modalActionsMobile: {
  flexDirection: 'column',
  alignItems: 'stretch',
},
};

export default WorkingHoursPage;