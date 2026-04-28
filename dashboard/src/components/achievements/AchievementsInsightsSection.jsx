import { BarChart3, Sparkles } from 'lucide-react';
import styles from '../../styles/achievementsSummaryStyles';
import DistributionBar from './DistributionBar';
import InsightCard from './InsightCard';

function AchievementsInsightsSection({ distribution, topInsights, contentVisible }) {
  return (
    <div style={styles.twoCol}>
      <section style={styles.panel}>
        <div style={styles.panelHead}>
          <BarChart3 size={20} strokeWidth={2.3} color="#7a523c" />
          <h3 style={styles.panelTitle}>توزيع النتائج</h3>
        </div>

        <p style={styles.panelSub}>نسبة كل حالة من إجمالي المواعيد في الفترة</p>

        <DistributionBar
          label="منجز"
          pct={distribution?.donePercentage ?? 0}
          color="#059669"
          animate={contentVisible}
        />
        <DistributionBar
          label="ملغى"
          pct={distribution?.cancelledPercentage ?? 0}
          color="#dc2626"
          animate={contentVisible}
        />
        <DistributionBar
          label="عدم حضور"
          pct={distribution?.noShowPercentage ?? 0}
          color="#7c3aed"
          animate={contentVisible}
        />
      </section>

      <section style={styles.panel}>
        <div style={styles.panelHead}>
          <Sparkles size={20} strokeWidth={2.3} color="#7a523c" />
          <h3 style={styles.panelTitle}>رؤى الخدمات</h3>
        </div>

        <div style={styles.insightsGrid}>
          <InsightCard
            title="أكثر خدمة إنجازًا"
            insight={topInsights?.mostCompletedService}
          />
          <InsightCard
            title="أكثر خدمة إلغاءً"
            insight={topInsights?.mostCancelledService}
          />
          <InsightCard
            title="أكثر خدمة بعدم حضور"
            insight={topInsights?.mostNoShowService}
          />
        </div>
      </section>
    </div>
  );
}

export default AchievementsInsightsSection;