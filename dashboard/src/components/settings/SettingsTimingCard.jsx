function SettingsTimingCard({
  styles,
  animateIn,
  Icon,
  title,
  subtitle,
  value,
  onChange,
  delay,
}) {
  return (
    <div
      style={{
        ...styles.settingCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.42s ease, transform 0.42s ease',
        transitionDelay: delay,
      }}
    >
      <div style={styles.settingHeader}>
        <span style={styles.settingIconWrap}>
          <Icon size={18} strokeWidth={2.2} />
        </span>

        <div style={styles.settingHeaderText}>
          <h3 style={styles.settingTitle}>{title}</h3>
          <p style={styles.settingSubTitle}>{subtitle}</p>
        </div>
      </div>

      <div style={styles.inputWrap}>
        <span style={styles.inputSuffix}>دقيقة</span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={styles.inputField}
          min="0"
        />
      </div>
    </div>
  );
}

export default SettingsTimingCard;