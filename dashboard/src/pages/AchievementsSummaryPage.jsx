import { useCallback, useEffect, useState } from 'react';
import {
  CalendarDays,
  CheckCheck,
  CircleX,
  UserX,
  BarChart3,
  TrendingUp,
  Wallet,
  AlertTriangle,
  Sparkles,
  UserRound,
  Scissors,
  Clock3,
} from 'lucide-react';
import { getAchievementsSummary } from '../services/dashboardApi';

function formatTime12Hour(time) {
  if (!time) return '—';
  const cleanTime = String(time).slice(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(':');
  let hour = Number(hourStr);
  const minute = minuteStr || '00';
  const period = hour >= 12 ? 'م' : 'ص';
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${minute} ${period}`;
}

const STATUS_LABELS = {
  done: 'منجز',
  cancelled: 'ملغى',
  no_show: 'عدم حضور',
  booked: 'محجوز',
  confirmed: 'مؤكد',
};

const RANGE_OPTIONS = [
  { value: 'week', label: 'آخر أسبوع' },
  { value: 'month', label: 'آخر شهر' },
  { value: 'year', label: 'آخر سنة' },
  { value: 'day', label: 'تاريخ محدد' },
];

function localYmdToday() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().split('T')[0];
}

const STATUS_FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'done', label: 'منجزة' },
  { value: 'cancelled', label: 'ملغاة' },
  { value: 'no_show', label: 'عدم حضور' },
];

function FilterPillButton({ active, onClick, children, ariaPressed }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const inactiveIdle = '0 2px 6px rgba(15,23,42,0.06)';
  const activeIdle = '0 10px 22px rgba(20, 83, 45, 0.25)';
  let boxShadow = active ? activeIdle : inactiveIdle;
  if (hovered && !pressed) {
    boxShadow = active
      ? '0 16px 34px rgba(20, 83, 45, 0.38)'
      : '0 10px 24px rgba(15, 23, 42, 0.14)';
  } else if (pressed) {
    boxShadow = active
      ? '0 4px 14px rgba(20, 83, 45, 0.28)'
      : '0 2px 8px rgba(15,23,42,0.09)';
  }

  return (
    <button
      type="button"
      aria-pressed={ariaPressed}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => {
        setPressed(false);
        setHovered(false);
      }}
      style={{
        ...styles.filterPill,
        ...(active ? styles.filterPillActive : {}),
        transform: pressed ? 'translateY(2px)' : hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow,
        transition:
          'transform 0.14s ease, box-shadow 0.22s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease',
      }}
    >
      {children}
    </button>
  );
}

function DayDatePickerField({ value, onChange, disabled }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);

  let boxShadow = '0 2px 6px rgba(15,23,42,0.06)';
  if (focused) {
    boxShadow = '0 0 0 3px rgba(184, 119, 74, 0.22), 0 10px 24px rgba(15, 23, 42, 0.12)';
  } else if (hovered && !pressed) {
    boxShadow = '0 10px 24px rgba(15, 23, 42, 0.14)';
  } else if (pressed) {
    boxShadow = '0 2px 8px rgba(15,23,42,0.09)';
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '8px 14px 8px 12px',
        borderRadius: '999px',
        border: focused ? '1px solid rgba(184, 119, 74, 0.55)' : '1px solid #e2e8f0',
        background: '#fff',
        boxShadow,
        transform: pressed ? 'translateY(2px)' : hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition:
          'transform 0.14s ease, box-shadow 0.22s ease, border-color 0.2s ease, background 0.2s ease',
        opacity: disabled ? 0.55 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      <CalendarDays size={17} strokeWidth={2.2} style={{ color: '#64748b', flexShrink: 0 }} />
      <span style={styles.dayPickerInnerLabel}>اختر اليوم</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.dayPickerInput}
      />
    </div>
  );
}

function AchievementsSummaryPage({ barberId }) {
  const [range, setRange] = useState('month');
  const [specificDate, setSpecificDate] = useState(localYmdToday);
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [payload, setPayload] = useState(null);
  const [contentVisible, setContentVisible] = useState(false);

  const load = useCallback(async () => {
    if (!barberId) {
      setLoading(false);
      setError('معرّف الحلاق غير متوفر');
      return;
    }
    try {
      setLoading(true);
      setError('');
      const res = await getAchievementsSummary({
        barberId,
        range,
        status,
        ...(range === 'day' ? { date: specificDate } : {}),
      });
      setPayload(res?.data || null);
    } catch (e) {
      console.error('Achievements summary error:', e);
      setError(e?.message || 'تعذر تحميل البيانات');
      setPayload(null);
    } finally {
      setLoading(false);
    }
  }, [barberId, range, status, specificDate]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (loading || !payload?.summary) {
      setContentVisible(false);
      return;
    }
    setContentVisible(false);
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setContentVisible(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, [loading, payload, range, status, specificDate]);

  const summary = payload?.summary;
  const distribution = payload?.distribution;
  const topInsights = payload?.topInsights;
  const appointments = payload?.appointments || [];
  const period = payload?.period;

  return (
    <div style={styles.wrap}>
      {error && (
        <div style={styles.errorBanner} role="alert">
          <AlertTriangle size={18} strokeWidth={2.2} />
          <span>{error}</span>
        </div>
      )}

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

          <section style={styles.listSection}>
            <div style={styles.listHead}>
              <CalendarDays size={22} strokeWidth={2.3} color="#7a523c" />
              <h3 style={styles.listTitle}>المواعيد المطابقة للفلتر</h3>
              <span style={styles.listCount}>{appointments.length}</span>
            </div>
            {appointments.length === 0 ? (
              <div
                style={{
                  ...styles.emptyState,
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible ? 'translateY(0)' : 'translateY(12px)',
                  transition: 'opacity 0.45s ease 0.2s, transform 0.45s ease 0.2s',
                }}
              >
                <CalendarDays size={40} strokeWidth={1.8} color="#94a3b8" />
                <p style={styles.emptyTitle}>لا توجد مواعيد ضمن هذا الاختيار</p>
                <p style={styles.emptySub}>جرّب تغيير الفترة أو حالة الموعد</p>
              </div>
            ) : (
              <div style={styles.listWrap}>
                {appointments.map((a, index) => (
                  <div
                    key={a.id}
                    style={{
                      ...styles.row,
                      opacity: contentVisible ? 1 : 0,
                      transform: contentVisible ? 'translateY(0)' : 'translateY(10px)',
                      transition:
                        'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                      transitionDelay: contentVisible ? `${0.06 + index * 0.045}s` : '0s',
                    }}
                  >
                    <div style={styles.rowMain}>
                      <span style={styles.rowName}>
                        <UserRound size={16} strokeWidth={2.2} />
                        {a.customerName}
                      </span>
                      <span style={styles.rowService}>
                        <Scissors size={15} strokeWidth={2.2} />
                        {a.serviceName}
                      </span>
                    </div>
                    <div style={styles.rowMeta}>
                      <span style={styles.rowDate}>
                        <CalendarDays size={14} />
                        {a.appointmentDate}
                      </span>
                      <span style={styles.rowTime}>
                        <Clock3 size={14} />
                        {formatTime12Hour(a.appointmentStart)}
                      </span>
                      <span
                        style={{
                          ...styles.statusBadge,
                          ...statusBadgeStyle(a.status),
                        }}
                      >
                        {STATUS_LABELS[a.status] || a.status}
                      </span>
                      <span style={styles.price}>₪ {Number(a.servicePrice || 0).toFixed(0)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function statusBadgeStyle(st) {
  if (st === 'done') return { background: '#ecfdf5', color: '#047857' };
  if (st === 'cancelled') return { background: '#fef2f2', color: '#b91c1c' };
  if (st === 'no_show') return { background: '#f5f3ff', color: '#6d28d9' };
  return { background: '#f1f5f9', color: '#475569' };
}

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

const styles = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
  },
  contentReveal: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
    transition: 'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)',
    willChange: 'opacity, transform',
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    borderRadius: '16px',
    background: '#fef2f2',
    color: '#991b1b',
    fontWeight: 600,
    fontSize: '14px',
    border: '1px solid #fecaca',
  },
  filterCard: {
    background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    borderRadius: '24px',
    padding: '20px 22px',
    border: '1px solid #e8edf3',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
  },
  filterHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '16px',
  },
  filterTitle: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 800,
    fontSize: '15px',
    color: '#0f172a',
  },
  periodHint: {
    fontSize: '12px',
    color: '#64748b',
    fontWeight: 600,
    direction: 'ltr',
    unicodeBidi: 'plaintext',
  },
  filterRows: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  filterLabel: {
    fontSize: '12px',
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.02em',
  },
  pillRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  dayPickerRow: {
    marginTop: '6px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '8px',
  },
  dayPickerInnerLabel: {
    fontSize: '12px',
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.02em',
    userSelect: 'none',
  },
  dayPickerInput: {
    border: 'none',
    background: 'transparent',
    fontSize: '13px',
    fontWeight: 700,
    color: '#0f172a',
    padding: '4px 2px',
    minWidth: '132px',
    cursor: 'pointer',
    direction: 'ltr',
    unicodeBidi: 'plaintext',
    outline: 'none',
    fontFamily: 'inherit',
  },
  filterPill: {
    border: '1px solid #e2e8f0',
    background: '#fff',
    borderRadius: '999px',
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#475569',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 6px rgba(15,23,42,0.04)',
  },
  filterPillActive: {
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#fff',
    borderColor: 'transparent',
    boxShadow: '0 10px 22px rgba(20, 83, 45, 0.25)',
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '14px',
  },
  skeletonCard: {
    minHeight: '112px',
    borderRadius: '20px',
    background: '#f1f5f9',
  },
  summaryCard: {
    borderRadius: '20px',
    padding: '16px 18px',
    color: '#fff',
    minHeight: '112px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  summaryTop: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  summaryIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.22)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryValue: {
    fontSize: '26px',
    fontWeight: 800,
    letterSpacing: '-0.02em',
    marginTop: '4px',
  },
  summaryTitle: {
    fontSize: '12px',
    fontWeight: 700,
    opacity: 0.95,
    marginTop: '6px',
    lineHeight: 1.4,
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
  },
  panel: {
    background: '#fff',
    borderRadius: '24px',
    padding: '20px 22px',
    border: '1px solid #eef2f7',
    boxShadow: '0 10px 28px rgba(15, 23, 42, 0.06)',
  },
  panelHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '6px',
  },
  panelTitle: {
    margin: 0,
    fontSize: '17px',
    fontWeight: 800,
    color: '#0f172a',
  },
  panelSub: {
    margin: '0 0 16px 0',
    fontSize: '13px',
    color: '#64748b',
    lineHeight: 1.5,
  },
  distRow: {
    marginBottom: '14px',
  },
  distLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#334155',
  },
  distLabel: {},
  distPct: { color: '#64748b', fontVariantNumeric: 'tabular-nums' },
  distTrack: {
    height: '10px',
    borderRadius: '999px',
    background: '#f1f5f9',
    overflow: 'hidden',
  },
  distFill: {
    height: '100%',
    borderRadius: '999px',
  },
  insightsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  insightCard: {
    padding: '14px 16px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    border: '1px solid #e2e8f0',
  },
  insightTitle: {
    fontSize: '12px',
    fontWeight: 800,
    color: '#64748b',
    marginBottom: '8px',
  },
  insightName: {
    fontSize: '15px',
    fontWeight: 800,
    color: '#0f172a',
  },
  insightCount: {
    fontSize: '13px',
    color: '#475569',
    marginTop: '4px',
    fontWeight: 600,
  },
  insightEmpty: {
    fontSize: '13px',
    color: '#94a3b8',
    fontWeight: 600,
  },
  listSection: {
    background: '#fff',
    borderRadius: '24px',
    padding: '20px 22px',
    border: '1px solid #eef2f7',
    boxShadow: '0 10px 28px rgba(15, 23, 42, 0.06)',
  },
  listHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  listTitle: {
    margin: 0,
    flex: 1,
    fontSize: '17px',
    fontWeight: 800,
    color: '#0f172a',
    minWidth: '200px',
  },
  listCount: {
    fontSize: '13px',
    fontWeight: 800,
    color: '#5c4030',
    background: '#ecfdf5',
    padding: '6px 12px',
    borderRadius: '999px',
  },
  listWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '18px',
    border: '1px solid #eef0f2',
    background: '#f9fafb',
    transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
  },
  rowMain: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: '180px',
    flex: '1 1 200px',
  },
  rowName: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 800,
    fontSize: '15px',
    color: '#0f172a',
  },
  rowService: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#64748b',
    fontWeight: 600,
  },
  rowMeta: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'flex-end',
  },
  rowDate: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#475569',
    fontWeight: 600,
    direction: 'ltr',
    unicodeBidi: 'plaintext',
  },
  rowTime: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#475569',
    fontWeight: 600,
  },
  statusBadge: {
    fontSize: '12px',
    fontWeight: 800,
    padding: '6px 10px',
    borderRadius: '999px',
  },
  price: {
    fontSize: '14px',
    fontWeight: 800,
    color: '#0f172a',
    direction: 'ltr',
    unicodeBidi: 'plaintext',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#64748b',
  },
  emptyTitle: {
    margin: '12px 0 6px',
    fontSize: '16px',
    fontWeight: 800,
    color: '#475569',
  },
  emptySub: {
    margin: 0,
    fontSize: '14px',
    color: '#94a3b8',
  },
};

export default AchievementsSummaryPage;
