import { useEffect, useState } from "react";
import PageFeedbackAlerts from "../components/shared/PageFeedbackAlerts";
import SettingsDataState from "../components/settings/SettingsDataState";
import SettingsPageContent from "../components/settings/SettingsPageContent";
import useSettingsNotifications from "../hooks/settings/useSettingsNotifications";
import useSettingsForm from "../hooks/settings/useSettingsForm";
import usePressableButtons from "../hooks/settings/usePressableButtons";
import styles from "../styles/settingsPageStyles";
function SettingsPage({ settings, loading }) {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [animateIn, setAnimateIn] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 640 : false
  );

  const {
    notificationsEnabled,
    isEnablingNotifications,
    isCheckingNotificationStatus,
    handleToggleNotifications,
  } = useSettingsNotifications({
    settings,
    setSuccessMessage,
    setErrorMessage,
  });

  const {
    reminderTime,
    setReminderTime,
    graceTime,
    setGraceTime,
    isSaving,
    handleReset,
    handleSave,
  } = useSettingsForm({
    settings,
    setSuccessMessage,
    setErrorMessage,
  });

  const { getPressHandlers, getPressableStyle } = usePressableButtons();

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      style={{
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? "translateY(0)" : "translateY(18px)",
        transition: "opacity 0.45s ease, transform 0.45s ease",
      }}
    >
      <PageFeedbackAlerts
        successMessage={successMessage}
        errorMessage={errorMessage}
      />

      <SettingsDataState
        loading={loading}
        settings={settings}
        styles={styles}
      />

      {!loading && settings ? (
        <SettingsPageContent
          styles={styles}
          animateIn={animateIn}
          isMobile={isMobile}
          notificationsEnabled={notificationsEnabled}
          isEnablingNotifications={isEnablingNotifications}
          isCheckingNotificationStatus={isCheckingNotificationStatus}
          handleToggleNotifications={handleToggleNotifications}
          reminderTime={reminderTime}
          setReminderTime={setReminderTime}
          graceTime={graceTime}
          setGraceTime={setGraceTime}
          isSaving={isSaving}
          handleSave={handleSave}
          handleReset={handleReset}
          getPressHandlers={getPressHandlers}
          getPressableStyle={getPressableStyle}
        />
      ) : null}
    </section>
  );
}




export default SettingsPage;
