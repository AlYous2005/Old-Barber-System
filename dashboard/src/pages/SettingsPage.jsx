import { useEffect, useState , useCallback } from 'react';
import {
  Settings2,
  BellRing,
  TimerReset,
  Save,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import PageFeedbackAlerts from '../components/PageFeedbackAlerts';

function SettingsPage({ settings, loading }) {
  const [reminderTime, setReminderTime] = useState('');
  const [graceTime, setGraceTime] = useState('');
  const [isSaving, setIsSaving] = useState(false);
   const [isEnablingNotifications, setIsEnablingNotifications] = useState(false);
   const [isCheckingNotificationStatus, setIsCheckingNotificationStatus] = useState(false);
   const [notificationsEnabled, setNotificationsEnabled] = useState(false);
   const [successMessage, setSuccessMessage] = useState('');
   const [errorMessage, setErrorMessage] = useState('');
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );


  const syncNotificationStatus = useCallback(async () => {
  try {
    setIsCheckingNotificationStatus(true);
    setErrorMessage('');

    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      setNotificationsEnabled(false);
      return;
    }

    if (Notification.permission !== 'granted') {
      setNotificationsEnabled(false);
      return;
    }

    const barberId = settings?.barber_id || 1;
    const registration = await navigator.serviceWorker.register('/service-worker.js');
    const subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      setNotificationsEnabled(false);
      return;
    }

    const subscriptionJson = subscription.toJSON();
    const endpoint = subscriptionJson?.endpoint;

    if (!endpoint) {
      setNotificationsEnabled(false);
      return;
    }

    const response = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions/status`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        barber_id: barberId,
        endpoint,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'فشل في قراءة حالة الإشعارات');
    }

    setNotificationsEnabled(Boolean(data?.data?.is_active));
  } catch (error) {
    console.error('Sync notification status error:', error);
    setNotificationsEnabled(false);
  } finally {
    setIsCheckingNotificationStatus(false);
  }
}, [settings]);

  useEffect(() => {
    if (settings) {
      setReminderTime(
        settings.reminder_minutes_before !== undefined &&
          settings.reminder_minutes_before !== null
          ? String(settings.reminder_minutes_before)
          : ''
      );
      setGraceTime(
        settings.late_grace_minutes !== undefined &&
          settings.late_grace_minutes !== null
          ? String(settings.late_grace_minutes)
          : ''
      );
    }
  }, [settings]);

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

  useEffect(() => {
  if (!settings) return;
  syncNotificationStatus();
}, [settings, syncNotificationStatus]);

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
  

const PUSH_API_BASE_URL = 'https://swell-brisket-unblock.ngrok-free.dev';
const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }

  return outputArray;
}


const getDeviceLabel = () => {
  if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) return 'iPhone';
  if (/Android/i.test(navigator.userAgent)) return 'Android';
  return 'Web';
};




const handleToggleNotifications = async () => {
  try {
    setIsEnablingNotifications(true);
    setSuccessMessage('');
    setErrorMessage('');

    if (!('serviceWorker' in navigator)) {
      throw new Error('هذا المتصفح لا يدعم Service Worker');
    }

    if (!('Notification' in window)) {
      throw new Error('هذا الجهاز لا يدعم الإشعارات');
    }

    if (!('PushManager' in window)) {
      throw new Error('هذا الجهاز لا يدعم Push Notifications');
    }

    if (!vapidPublicKey) {
      throw new Error('مفتاح VAPID العام غير موجود داخل dashboard/.env');
    }

    const barberId = settings?.barber_id || 1;
    const registration = await navigator.serviceWorker.register('/service-worker.js');

    if (notificationsEnabled) {
      const existingSubscription = await registration.pushManager.getSubscription();

      if (!existingSubscription) {
        setNotificationsEnabled(false);
        setSuccessMessage('تم إيقاف إشعارات التطبيق بنجاح');
        return;
      }

      const subscriptionJson = existingSubscription.toJSON();

      const disableResponse = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          barber_id: barberId,
          endpoint: subscriptionJson.endpoint,
          is_active: false,
        }),
      });

      const disableData = await disableResponse.json();

      if (!disableResponse.ok || !disableData.success) {
        throw new Error(disableData.message || 'فشل في إيقاف إشعارات التطبيق');
      }

      setNotificationsEnabled(false);
      setSuccessMessage('تم إيقاف إشعارات التطبيق بنجاح');
      return;
    }

    let permission = Notification.permission;

    if (permission === 'default') {
      permission = await Notification.requestPermission();
    }

    if (permission !== 'granted') {
      throw new Error('لم يتم منح إذن الإشعارات');
    }

    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      });
    }

    const subscriptionJson = subscription.toJSON();

    if (
      !subscriptionJson?.endpoint ||
      !subscriptionJson?.keys?.p256dh ||
      !subscriptionJson?.keys?.auth
    ) {
      throw new Error('بيانات الاشتراك غير مكتملة');
    }

    const response = await fetch(`${PUSH_API_BASE_URL}/api/push-subscriptions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        barber_id: barberId,
        endpoint: subscriptionJson.endpoint,
        p256dh: subscriptionJson.keys.p256dh,
        auth: subscriptionJson.keys.auth,
        device_label: getDeviceLabel(),
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'فشل في حفظ اشتراك الإشعارات');
    }

    setNotificationsEnabled(true);
    setSuccessMessage('تم تفعيل إشعارات التطبيق بنجاح');
  } catch (error) {
    console.error('Toggle notifications error:', error);
    setErrorMessage(error.message || 'حدث خطأ أثناء تحديث حالة الإشعارات');
  } finally {
    setIsEnablingNotifications(false);
  }
};

  const handleReset = () => {
    if (!settings) return;

    setReminderTime(
      settings.reminder_minutes_before !== undefined &&
        settings.reminder_minutes_before !== null
        ? String(settings.reminder_minutes_before)
        : ''
    );

    setGraceTime(
      settings.late_grace_minutes !== undefined &&
        settings.late_grace_minutes !== null
        ? String(settings.late_grace_minutes)
        : ''
    );

    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setSuccessMessage('');
      setErrorMessage('');

      const reminderValue = Number(reminderTime);
      const graceValue = Number(graceTime);

      if (Number.isNaN(reminderValue) || Number.isNaN(graceValue)) {
        setErrorMessage('يرجى إدخال أرقام صحيحة فقط');
        return;
      }

      if (reminderValue < 0 || graceValue < 0) {
        setErrorMessage('لا يمكن إدخال قيم سالبة');
        return;
      }

      const barberId = settings?.barber_id || 1;

      const response = await fetch(`http://localhost:3000/api/barber-settings/${barberId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reminder_minutes_before: reminderValue,
          late_grace_minutes: graceValue,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'فشل في حفظ التعديلات');
      }

      setReminderTime(
        data?.data?.reminder_minutes_before !== undefined &&
          data?.data?.reminder_minutes_before !== null
          ? String(data.data.reminder_minutes_before)
          : ''
      );

      setGraceTime(
        data?.data?.late_grace_minutes !== undefined &&
          data?.data?.late_grace_minutes !== null
          ? String(data.data.late_grace_minutes)
          : ''
      );

      setSuccessMessage('تم حفظ التعديلات بنجاح');
    } catch (error) {
      console.error('Settings update error:', error.message);
      setErrorMessage(error.message || 'حدث خطأ أثناء حفظ التعديلات');
    } finally {
      setIsSaving(false);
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
            <Settings2 size={20} strokeWidth={2.4} />
          </span>
          <h2 style={styles.sectionTitle}>إعدادات الحلاق</h2>
        </div>
      </div>

      <PageFeedbackAlerts successMessage={successMessage} errorMessage={errorMessage} />

      {loading ? (
        <div style={styles.infoText}>جاري تحميل الإعدادات...</div>
      ) : !settings ? (
        <div style={styles.emptyState}>لا توجد إعدادات متاحة حاليًا</div>
      ) : (
        <>
          <div
            style={{
              ...styles.introCard,
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
              transition: 'opacity 0.45s ease, transform 0.45s ease',
              transitionDelay: '0.06s',
            }}
          >
            <div style={styles.introCardContent}>
              <span style={styles.introIconWrap}>
                <Sparkles size={18} strokeWidth={2.4} />
              </span>

              <div style={styles.introTextWrap}>
                <h3 style={styles.introTitle}>تخصيص الإعدادات</h3>
                <p style={styles.introText}>
                  يمكنك تعديل مدة التذكير قبل الموعد ومدة السماح للتأخير بما يناسب
                  أسلوب عمل الحلاق
                </p>
              </div>
            </div>
          </div>
                                            <div
  style={{
    ...styles.settingCard,
    opacity: animateIn ? 1 : 0,
    transform: animateIn ? 'translateY(0)' : 'translateY(20px)',
    transition: 'opacity 0.42s ease, transform 0.42s ease',
    transitionDelay: '0.10s',
    marginBottom: '16px',
  }}
>
  <div style={styles.settingHeader}>
    <span style={styles.settingIconWrap}>
      <BellRing size={18} strokeWidth={2.2} />
    </span>
    <div style={styles.settingHeaderText}>
      <h3 style={styles.settingTitle}>إشعارات التطبيق</h3>
      <p style={styles.settingSubTitle}>
        فعّل الإشعارات على هذا الجهاز حتى تصلك تنبيهات الحجوزات الجديدة
        والإلغاء وتحديثات المواعيد
      </p>
    </div>
  </div>

  <div
    style={{
      ...styles.actionsRow,
      ...(isMobile ? styles.actionsRowMobile : {}),
      justifyContent: isMobile ? 'stretch' : 'flex-start',
      marginTop: '8px',
    }}
  >
    <button
  type="button"
  onClick={handleToggleNotifications}
  disabled={isEnablingNotifications || isCheckingNotificationStatus}
  {...getPressHandlers('toggle-notifications')}
  style={getPressableStyle(
    {
      ...(notificationsEnabled ? styles.dangerButton : styles.primaryButton),
      ...(isMobile ? styles.fullWidthButton : {}),
    },
    'toggle-notifications'
  )}
>
  <span style={styles.buttonContent}>
    <BellRing size={16} strokeWidth={2.4} />
    <span>
      {isCheckingNotificationStatus
        ? 'جاري التحقق...'
        : isEnablingNotifications
          ? notificationsEnabled
            ? 'جاري الإيقاف...'
            : 'جاري التفعيل...'
          : notificationsEnabled
            ? 'إيقاف إشعارات التطبيق'
            : 'تفعيل إشعارات التطبيق'}
    </span>
  </span>
</button>
        <p
  style={{
    margin: '12px 0 0 0',
    fontSize: '13px',
    color: notificationsEnabled ? '#166534' : '#b42318',
    lineHeight: 1.7,
  }}
>
  {notificationsEnabled
    ? 'الإشعارات مفعلة حاليًا على هذا الجهاز'
    : 'الإشعارات متوقفة حاليًا على هذا الجهاز'}
</p>
          
          </div>
        </div>
          <div style={styles.settingsGrid}>
            <div
              style={{
                ...styles.settingCard,
                opacity: animateIn ? 1 : 0,
                transform: animateIn ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.42s ease, transform 0.42s ease',
                transitionDelay: '0.12s',
              }}
            >
              <div style={styles.settingHeader}>
                <span style={styles.settingIconWrap}>
                  <BellRing size={18} strokeWidth={2.2} />
                </span>
                <div style={styles.settingHeaderText}>
                  <h3 style={styles.settingTitle}>التذكير قبل الموعد</h3>
                  <p style={styles.settingSubTitle}>
                    عدد الدقائق قبل الموعد لإرسال التذكير
                  </p>
                </div>
              </div>

              <div style={styles.inputWrap}>
                <span style={styles.inputSuffix}>دقيقة</span>
                <input
                  type="number"
                  value={reminderTime}
                  onChange={(e) => setReminderTime(e.target.value)}
                  style={styles.inputField}
                  min="0"
                />
              </div>
            </div>

            <div
              style={{
                ...styles.settingCard,
                opacity: animateIn ? 1 : 0,
                transform: animateIn ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.42s ease, transform 0.42s ease',
                transitionDelay: '0.20s',
              }}
            >
              <div style={styles.settingHeader}>
                <span style={styles.settingIconWrap}>
                  <TimerReset size={18} strokeWidth={2.2} />
                </span>
                <div style={styles.settingHeaderText}>
                  <h3 style={styles.settingTitle}>مدة السماح للتأخير</h3>
                  <p style={styles.settingSubTitle}>
                    عدد الدقائق المسموح بها بعد بداية الموعد
                  </p>
                </div>
              </div>

              <div style={styles.inputWrap}>
                <span style={styles.inputSuffix}>دقيقة</span>
                <input
                  type="number"
                  value={graceTime}
                  onChange={(e) => setGraceTime(e.target.value)}
                  style={styles.inputField}
                  min="0"
                />
              </div>
            </div>
          </div>

          <div
            style={{
              ...styles.actionsRow,
              ...(isMobile ? styles.actionsRowMobile : {}),
              opacity: animateIn ? 1 : 0,
              transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
              transition: 'opacity 0.42s ease, transform 0.42s ease',
              transitionDelay: '0.28s',
            }}
          >
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              {...getPressHandlers('save-settings')}
              style={getPressableStyle(
                {
                  ...styles.primaryButton,
                  ...(isMobile ? styles.fullWidthButton : {}),
                },
                'save-settings'
              )}
            >
              <span style={styles.buttonContent}>
                <Save size={16} strokeWidth={2.4} />
                <span>{isSaving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={isSaving}
              {...getPressHandlers('reset-settings')}
              style={getPressableStyle(
                {
                  ...styles.secondaryButton,
                  ...(isMobile ? styles.fullWidthButton : {}),
                },
                'reset-settings'
              )}
            >
              <span style={styles.buttonContent}>
                <RotateCcw size={16} strokeWidth={2.4} />
                <span>إعادة تعيين</span>
              </span>
            </button>
          </div>
        </>
      )}
    </section>
  );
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

  introCard: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '24px',
    padding: '18px',
    marginBottom: '18px',
  },

  introCardContent: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },

  introIconWrap: {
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

  introTextWrap: {
    minWidth: 0,
  },

  introTitle: {
    margin: 0,
    fontSize: '21px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  introText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#4b5563',
    lineHeight: 1.7,
  },

  settingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
  },

  settingCard: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '18px',
    border: '1px solid #edf1f3',
    boxShadow: '0 8px 18px rgba(15,23,42,0.05)',
  },

  settingHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginBottom: '16px',
  },

  settingIconWrap: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  settingHeaderText: {
    minWidth: 0,
  },

  settingTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#111827',
  },

  settingSubTitle: {
    margin: '6px 0 0 0',
    fontSize: '13px',
    color: '#6b7280',
    lineHeight: 1.7,
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: '#f9fbfa',
    border: '1px solid #e4ece7',
    borderRadius: '18px',
    minHeight: '56px',
    overflow: 'hidden',
  },

  inputField: {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    padding: '0 16px',
    fontSize: '16px',
    color: '#111827',
    fontFamily: 'inherit',
    textAlign: 'center',
  },

  inputSuffix: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '78px',
    height: '56px',
    background: '#eef7f1',
    color: '#5c4030',
    borderLeft: '1px solid #dcefe2',
    fontSize: '13px',
    fontWeight: 'bold',
    padding: '0 12px',
    boxSizing: 'border-box',
  },

  actionsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '20px',
    flexWrap: 'wrap',
  },

  actionsRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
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

  dangerButton: {
  border: 'none',
  borderRadius: '16px',
  padding: '13px 18px',
  background: 'linear-gradient(135deg, #c9544a 0%, #a8423a 100%)',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: 'bold',
  cursor: 'pointer',
  boxShadow: '0 12px 20px rgba(140,56,48,0.20)',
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

  fullWidthButton: {
    width: '100%',
  },

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },
};

export default SettingsPage;