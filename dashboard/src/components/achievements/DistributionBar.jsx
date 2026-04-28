import styles from '../../styles/achievementsSummaryStyles';

function DistributionBar({ label, pct, color, animate }) {
  const w = Math.min(100, Math.max(0, pct));
  const widthPct = animate ? w : 0;

  return (
    <div style={styles.distRow}>
      <div style={styles.distLabelRow}>
        <span style={styles.distLabel}>{label}</span>
        <span style={styles.distPct}>{w}%</span>
      </div>
      <div style={styles.distTrack}>
        <div
          style={{
            ...styles.distFill,
            width: `${widthPct}%`,
            background: color,
            transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>
    </div>
  );
}

export default DistributionBar;