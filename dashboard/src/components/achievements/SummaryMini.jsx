import styles from '../../styles/achievementsSummaryStyles';

function SummaryMini({ title, value, icon: Icon, gradient, shadow, enterDelay = '0s', visible }) {
  return (
    <div
      style={{
        ...styles.summaryCard,
        background: gradient,
        boxShadow: shadow,
        transform: visible ? 'translateY(0)' : 'translateY(14px)',
        transition: `transform 0.46s cubic-bezier(0.22, 1, 0.36, 1) ${enterDelay}`,
      }}
    >
      <div style={styles.summaryTop}>
        <span style={styles.summaryIcon}>
          {Icon ? <Icon size={20} strokeWidth={2.3} /> : null}
        </span>
      </div>
      <div style={styles.summaryValue}>{value}</div>
      <div style={styles.summaryTitle}>{title}</div>
    </div>
  );
}

export default SummaryMini;