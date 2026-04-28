import { AlertTriangle } from 'lucide-react';
import styles from '../styles/achievementsSummaryStyles';
import useAchievementsSummary from '../hooks/achievements/useAchievementsSummary';
import AchievementsFiltersCard from '../components/achievements/AchievementsFiltersCard';
import AchievementsSummaryGrid from '../components/achievements/AchievementsSummaryGrid';
import AchievementsInsightsSection from '../components/achievements/AchievementsInsightsSection';
import AchievementsAppointmentsSection from '../components/achievements/AchievementsAppointmentsSection';

function AchievementsSummaryPage({ barberId }) {
  const {
    range,
    setRange,
    specificDate,
    setSpecificDate,
    status,
    setStatus,
    loading,
    error,
    contentVisible,
    summary,
    distribution,
    topInsights,
    appointments,
    period,
  } = useAchievementsSummary({ barberId });

  return (
    <div style={styles.wrap}>
      {error && (
        <div style={styles.errorBanner} role="alert">
          <AlertTriangle size={18} strokeWidth={2.2} />
          <span>{error}</span>
        </div>
      )}

      <AchievementsFiltersCard
        range={range}
        setRange={setRange}
        period={period}
        loading={loading}
        specificDate={specificDate}
        setSpecificDate={setSpecificDate}
        status={status}
        setStatus={setStatus}
      />

      {loading && (
        <div style={styles.summaryGrid}>
          {[1, 2, 3, 4, 5, 6].map((k) => (
            <div key={k} style={styles.skeletonCard} />
          ))}
        </div>
      )}

      {!loading && summary && (
        <div
          style={{
            ...styles.contentReveal,
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <AchievementsSummaryGrid
            summary={summary}
            contentVisible={contentVisible}
          />

          <AchievementsInsightsSection
            distribution={distribution}
            topInsights={topInsights}
            contentVisible={contentVisible}
          />

          <AchievementsAppointmentsSection
            appointments={appointments}
            contentVisible={contentVisible}
          />
        </div>
      )}
    </div>
  );
}

export default AchievementsSummaryPage;