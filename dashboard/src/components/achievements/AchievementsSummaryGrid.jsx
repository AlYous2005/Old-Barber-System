import {
  CalendarDays,
  CheckCheck,
  CircleX,
  UserX,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import styles from '../../styles/achievementsSummaryStyles';
import SummaryMini from './SummaryMini';

function AchievementsSummaryGrid({ summary, contentVisible }) {
  return (
    <div style={styles.summaryGrid}>
      <SummaryMini
        title="إجمالي المواعيد"
        value={summary.totalAppointments}
        icon={CalendarDays}
        gradient="linear-gradient(135deg, #b45309 0%, #9a4e2e 55%, #8a4a2a 100%)"
        shadow="0 14px 28px rgba(230, 74, 25, 0.22)"
        enterDelay="0s"
        visible={contentVisible}
      />

      <SummaryMini
        title="منجزة"
        value={summary.doneCount}
        icon={CheckCheck}
        gradient="linear-gradient(135deg, #34d399 0%, #059669 100%)"
        shadow="0 14px 28px rgba(5, 150, 105, 0.20)"
        enterDelay="0.04s"
        visible={contentVisible}
      />

      <SummaryMini
        title="ملغاة"
        value={summary.cancelledCount}
        icon={CircleX}
        gradient="linear-gradient(135deg, #f87171 0%, #dc2626 100%)"
        shadow="0 14px 28px rgba(220, 38, 38, 0.20)"
        enterDelay="0.08s"
        visible={contentVisible}
      />

      <SummaryMini
        title="عدم حضور"
        value={summary.noShowCount}
        icon={UserX}
        gradient="linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)"
        shadow="0 14px 28px rgba(124, 58, 237, 0.20)"
        enterDelay="0.12s"
        visible={contentVisible}
      />

      <SummaryMini
        title="معدل الإنجاز"
        value={`${summary.completionRate ?? 0}%`}
        icon={TrendingUp}
        gradient="linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)"
        shadow="0 14px 28px rgba(37, 99, 235, 0.20)"
        enterDelay="0.16s"
        visible={contentVisible}
      />

      <SummaryMini
        title="إيراد تقديري (منجز)"
        value={`₪ ${Number(summary.estimatedCompletedRevenue || 0).toFixed(0)}`}
        icon={Wallet}
        gradient="linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)"
        shadow="0 14px 28px rgba(13, 148, 136, 0.20)"
        enterDelay="0.2s"
        visible={contentVisible}
      />

      <SummaryMini
        title="إيراد مفقود (ملغى + عدم حضور)"
        value={`₪ ${Number(summary.estimatedLostRevenue || 0).toFixed(0)}`}
        icon={Wallet}
        gradient="linear-gradient(135deg, #fb923c 0%, #c2410c 100%)"
        shadow="0 14px 28px rgba(194, 65, 12, 0.18)"
        enterDelay="0.24s"
        visible={contentVisible}
      />
    </div>
  );
}

export default AchievementsSummaryGrid;