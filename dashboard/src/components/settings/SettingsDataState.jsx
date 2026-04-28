function SettingsDataState({ loading, settings, styles }) {
  if (loading) {
    return <div style={styles.infoText}>جاري تحميل الإعدادات...</div>;
  }

  if (!settings) {
    return <div style={styles.emptyState}>لا توجد إعدادات متاحة حاليًا</div>;
  }

  return null;
}

export default SettingsDataState;