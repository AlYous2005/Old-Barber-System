import styles from '../../styles/achievementsSummaryStyles';

function InsightCard({ title, insight }) {
  const has = insight && insight.count > 0;

  return (
    <div style={styles.insightCard}>
      <div style={styles.insightTitle}>{title}</div>
      {has ? (
        <>
          <div style={styles.insightName}>{insight.serviceName}</div>
          <div style={styles.insightCount}>{insight.count} موعد</div>
        </>
      ) : (
        <div style={styles.insightEmpty}>لا بيانات كافية</div>
      )}
    </div>
  );
}

export default InsightCard;