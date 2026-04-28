import { BellRing } from 'lucide-react';

function SettingsNotificationsCard({
  styles,
  animateIn,
  isMobile,
  notificationsEnabled,
  isEnablingNotifications,
  isCheckingNotificationStatus,
  handleToggleNotifications,
  getPressHandlers,
  getPressableStyle,
}) {
  return (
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
  );
}

export default SettingsNotificationsCard;