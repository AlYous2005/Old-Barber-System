import { BellRing, TimerReset } from 'lucide-react';
import SettingsPageHeader from './SettingsPageHeader';
import SettingsIntroCard from './SettingsIntroCard';
import SettingsNotificationsCard from './SettingsNotificationsCard';
import SettingsTimingCard from './SettingsTimingCard';
import SettingsActionsRow from './SettingsActionsRow';

function SettingsPageContent({
  styles,
  animateIn,
  isMobile,
  notificationsEnabled,
  isEnablingNotifications,
  isCheckingNotificationStatus,
  handleToggleNotifications,
  reminderTime,
  setReminderTime,
  graceTime,
  setGraceTime,
  isSaving,
  handleSave,
  handleReset,
  getPressHandlers,
  getPressableStyle,
}) {
  return (
    <div style={styles.sectionCard}>
      <SettingsPageHeader styles={styles} animateIn={animateIn} />

      <SettingsIntroCard styles={styles} animateIn={animateIn} />

      <SettingsNotificationsCard
        styles={styles}
        animateIn={animateIn}
        isMobile={isMobile}
        notificationsEnabled={notificationsEnabled}
        isEnablingNotifications={isEnablingNotifications}
        isCheckingNotificationStatus={isCheckingNotificationStatus}
        handleToggleNotifications={handleToggleNotifications}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
      />

      <div style={styles.settingsGrid}>
        <SettingsTimingCard
          styles={styles}
          animateIn={animateIn}
          Icon={BellRing}
          title="التذكير قبل الموعد"
          subtitle="عدد الدقائق قبل الموعد لإرسال التذكير"
          value={reminderTime}
          onChange={setReminderTime}
          delay="0.12s"
        />

        <SettingsTimingCard
          styles={styles}
          animateIn={animateIn}
          Icon={TimerReset}
          title="مدة السماح للتأخير"
          subtitle="عدد الدقائق المسموح بها بعد بداية الموعد"
          value={graceTime}
          onChange={setGraceTime}
          delay="0.20s"
        />
      </div>

      <SettingsActionsRow
        styles={styles}
        animateIn={animateIn}
        isMobile={isMobile}
        isSaving={isSaving}
        handleSave={handleSave}
        handleReset={handleReset}
        getPressHandlers={getPressHandlers}
        getPressableStyle={getPressableStyle}
      />
    </div>
  );
}

export default SettingsPageContent;