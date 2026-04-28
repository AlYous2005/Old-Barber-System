import { BarChart3 } from 'lucide-react';
import styles from '../../styles/achievementsSummaryStyles';
import {
  RANGE_OPTIONS,
  STATUS_FILTERS,
} from '../../utils/achievements/achievementsSummaryUtils';
import FilterPillButton from './FilterPillButton';
import DayDatePickerField from './DayDatePickerField';

function AchievementsFiltersCard({
  range,
  setRange,
  period,
  loading,
  specificDate,
  setSpecificDate,
  status,
  setStatus,
}) {
  return (
    <section style={styles.filterCard}>
      <div style={styles.filterHeader}>
        <span style={styles.filterTitle}>
          <BarChart3 size={18} strokeWidth={2.3} />
          الفلاتر
        </span>

        {period && !loading && (
          <span style={styles.periodHint}>
            {period.start} ← → {period.end}
          </span>
        )}
      </div>

      <div style={styles.filterRows}>
        <div style={styles.filterGroup}>
          <span style={styles.filterLabel}>الفترة الزمنية</span>
          <div style={styles.pillRow}>
            {RANGE_OPTIONS.map((opt) => (
              <FilterPillButton
                key={opt.value}
                active={range === opt.value}
                onClick={() => setRange(opt.value)}
                ariaPressed={range === opt.value}
              >
                {opt.label}
              </FilterPillButton>
            ))}
          </div>

          {range === 'day' && (
            <div style={styles.dayPickerRow}>
              <DayDatePickerField
                value={specificDate}
                onChange={setSpecificDate}
                disabled={loading}
              />
            </div>
          )}
        </div>

        <div style={styles.filterGroup}>
          <span style={styles.filterLabel}>حالة الموعد</span>
          <div style={styles.pillRow}>
            {STATUS_FILTERS.map((opt) => (
              <FilterPillButton
                key={opt.value}
                active={status === opt.value}
                onClick={() => setStatus(opt.value)}
                ariaPressed={status === opt.value}
              >
                {opt.label}
              </FilterPillButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsFiltersCard;