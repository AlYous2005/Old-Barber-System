import { useEffect, useMemo, useState } from 'react';
import { Clock3, Sparkles, UserRound, ChevronRight, Radio } from 'lucide-react';
import MarqueeText from './MarqueeText';
import {
  pickCurrentAndUpcoming,
  parseAppointmentDateTime,
  formatTimeUntil,
  timelineStatusLabel,
  formatLiveAppointmentClock,
} from '../utils/appointmentTimeline';

const MOBILE_MAX = 900;

function formatTimeRange(startTime, endTime) {
  const s = startTime != null ? String(startTime).slice(0, 5) : '—';
  const e = endTime != null ? String(endTime).slice(0, 5) : '—';
  return `${s} – ${e}`;
}

const MOBILE_THEME = {
  current: {
    barBg: 'linear-gradient(135deg, #8f4f2c 0%, #c9955a 52%, #e8b87a 100%)',
    barBorder: 'rgba(255, 230, 200, 0.55)',
    barShadow:
      '0 -2px 0 rgba(255,255,255,0.35) inset, 0 14px 36px rgba(120, 62, 28, 0.35), 0 6px 14px rgba(62, 38, 22, 0.22)',
    accent: '#fde68a',
  },
  upcoming: {
    barBg: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 48%, #38bdf8 100%)',
    barBorder: 'rgba(186, 230, 253, 0.55)',
    barShadow:
      '0 -2px 0 rgba(255,255,255,0.28) inset, 0 14px 36px rgba(12, 74, 110, 0.38), 0 6px 14px rgba(15, 52, 96, 0.25)',
    accent: '#bae6fd',
  },
};

/** ألوان الدائرة السفلية = لوحة الوضع الذي سينتقل إليه (عكس الشريط الحالي) */
const MOBILE_PEER_CIRCLE = {
  upcoming: {
    ring: 'rgba(56, 189, 248, 0.95)',
    fill: 'linear-gradient(145deg, #0ea5e9 0%, #0369a1 100%)',
  },
  current: {
    ring: 'rgba(251, 191, 36, 0.95)',
    fill: 'linear-gradient(145deg, #b45309 0%, #d97706 52%, #fbbf24 100%)',
  },
};

export default function AppointmentTimelineBar({
  appointments,
  todayYmd,
  mode,
  onModeChange,
  onActivateAppointment,
  /** موبايل: embedded = داخل تدفق الصفحة تحت الهيدر (افتراضي) | fixed = عائم أسفل الهيدر */
  mobileLayout = 'embedded',
}) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= MOBILE_MAX : false
  );
  const [barEntered, setBarEntered] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= MOBILE_MAX);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setBarEntered(false);
    const t = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setBarEntered(true));
    });
    return () => window.cancelAnimationFrame(t);
  }, []);

  const now = useMemo(() => new Date(), [tick]);

  const { current, upcoming } = useMemo(
    () => pickCurrentAndUpcoming(appointments, now, todayYmd),
    [appointments, todayYmd, now]
  );

  const [hoverSeg, setHoverSeg] = useState(null);

  const activeAppt = mode === 'current' ? current : upcoming;

  const startDt =
    activeAppt &&
    parseAppointmentDateTime(activeAppt.appointmentDate || todayYmd, activeAppt.startTime);
  const endDt =
    activeAppt &&
    parseAppointmentDateTime(activeAppt.appointmentDate || todayYmd, activeAppt.endTime);

  const timeUntil =
    mode === 'upcoming' && startDt ? formatTimeUntil(startDt) : null;

  const inWindow =
    activeAppt &&
    (() => {
      const s = parseAppointmentDateTime(
        activeAppt.appointmentDate || todayYmd,
        activeAppt.startTime
      );
      const e = parseAppointmentDateTime(
        activeAppt.appointmentDate || todayYmd,
        activeAppt.endTime
      );
      return s && e && now >= s && now <= e;
    })();

  const liveClock =
    activeAppt && startDt && endDt
      ? formatLiveAppointmentClock(now, startDt, endDt)
      : { primary: '—' };

  const statusText = activeAppt
    ? timelineStatusLabel(activeAppt.status, {
        isActiveWindow: mode === 'current' && !!inWindow,
      })
    : '—';

  const handleSegment = (nextMode) => {
    onModeChange(nextMode);
    const target = nextMode === 'current' ? current : upcoming;
    if (target) onActivateAppointment(target.id, { scroll: true, focus: true });
  };

  const handleBarClick = () => {
    if (activeAppt) onActivateAppointment(activeAppt.id, { scroll: true, focus: true });
  };

  const handleMobileToggle = () => {
    const next = mode === 'current' ? 'upcoming' : 'current';
    const target = next === 'current' ? current : upcoming;
    if (!target) return;
    setSpinning(true);
    window.setTimeout(() => {
      setSpinning(false);
      onModeChange(next);
      onActivateAppointment(target.id, { scroll: true, focus: true });
    }, 380);
  };

  const segCurrent = mode === 'current';
  const segUpcoming = mode === 'upcoming';

  const mobileTheme = MOBILE_THEME[mode === 'current' ? 'current' : 'upcoming'];
  const switchVisual = MOBILE_PEER_CIRCLE[mode === 'current' ? 'upcoming' : 'current'];
  const switchLabel = mode === 'current' ? 'القادم' : 'الحالي';

  if (!isMobile) {
    return (
      <section style={styles.wrap} aria-label="الخط الزمني للمواعيد">
        <div style={styles.toggleRow}>
          <button
            type="button"
            style={{
              ...styles.seg,
              ...(segCurrent ? styles.segOn : {}),
              opacity: !current ? 0.5 : 1,
              cursor: !current ? 'not-allowed' : 'pointer',
              boxShadow:
                hoverSeg === 'cur' && !segCurrent && current
                  ? '0 8px 20px rgba(74, 52, 40, 0.12)'
                  : segCurrent
                    ? '0 10px 26px rgba(184, 119, 74, 0.38)'
                    : '0 2px 8px rgba(15, 23, 42, 0.06)',
            }}
            onMouseEnter={() => setHoverSeg('cur')}
            onMouseLeave={() => setHoverSeg(null)}
            onClick={() => handleSegment('current')}
            aria-pressed={segCurrent}
            disabled={!current}
          >
            <span
              style={{
                ...styles.segIcon,
                ...(segCurrent ? styles.segIconGlow : {}),
              }}
            >
              <Sparkles size={16} strokeWidth={2.4} />
            </span>
            الحالية
            {!current && <span style={styles.badgeMuted}>لا يوجد</span>}
          </button>
          <button
            type="button"
            style={{
              ...styles.seg,
              ...(segUpcoming ? styles.segOn : {}),
              opacity: !upcoming ? 0.5 : 1,
              cursor: !upcoming ? 'not-allowed' : 'pointer',
              boxShadow:
                hoverSeg === 'up' && !segUpcoming && upcoming
                  ? '0 8px 20px rgba(74, 52, 40, 0.12)'
                  : segUpcoming
                    ? '0 10px 26px rgba(184, 119, 74, 0.38)'
                    : '0 2px 8px rgba(15, 23, 42, 0.06)',
            }}
            onMouseEnter={() => setHoverSeg('up')}
            onMouseLeave={() => setHoverSeg(null)}
            onClick={() => handleSegment('upcoming')}
            aria-pressed={segUpcoming}
            disabled={!upcoming}
          >
            <span
              style={{
                ...styles.segIcon,
                ...(segUpcoming ? styles.segIconGlow : {}),
              }}
            >
              <Clock3 size={16} strokeWidth={2.4} />
            </span>
            التالية
            {!upcoming && <span style={styles.badgeMuted}>لا يوجد</span>}
          </button>
        </div>

        <button
          type="button"
          style={styles.detailCard}
          onClick={handleBarClick}
          disabled={!activeAppt}
          aria-label="الانتقال إلى بطاقة الموعد"
        >
          {activeAppt ? (
            <>
              <div style={styles.detailTop}>
                <span style={styles.detailGlowIcon} aria-hidden>
                  <UserRound size={22} strokeWidth={2.2} />
                </span>
                <div style={styles.detailTextCol}>
                  <MarqueeText
                    text={activeAppt.customerName}
                    dir="ltr"
                    containerStyle={{ maxWidth: '100%' }}
                    style={styles.customer}
                  />
                  <span style={styles.timeRow}>
                    <Clock3 size={14} strokeWidth={2.2} style={{ opacity: 0.85 }} />
                    {formatTimeRange(activeAppt.startTime, activeAppt.endTime)}
                  </span>
                </div>
                <ChevronRight size={20} strokeWidth={2.2} style={styles.chevron} />
              </div>
              <div style={styles.detailBottom}>
                <span style={styles.statusPill}>{statusText}</span>
                {timeUntil && <span style={styles.countdown}>{timeUntil}</span>}
              </div>
            </>
          ) : (
            <span style={styles.emptyDetail}>لا توجد مواعيد مطابقة لهذا القسم اليوم</span>
          )}
        </button>
      </section>
    );
  }

  const canToggle = mode === 'current' ? !!upcoming : !!current;
  const showLiveRow = !!activeAppt && !!startDt && !!endDt;

  const mobileOuterStyle =
    mobileLayout === 'embedded'
      ? {
          position: 'relative',
          width: '100%',
          zIndex: 75,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
          marginBottom: '4px',
        }
      : {
          position: 'fixed',
          left: 0,
          right: 0,
          top: 'calc(82px + env(safe-area-inset-top, 0px))',
          zIndex: 79,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
        };

  return (
    <>
      {mobileLayout === 'fixed' ? (
        <div
          aria-hidden
          style={{
            height: 'calc(118px + env(safe-area-inset-top, 0px))',
            flexShrink: 0,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <div style={mobileOuterStyle}>
        <div
          style={{
            pointerEvents: 'auto',
            width: 'min(calc(100% - 24px), 520px)',
            transformOrigin: '50% 0%',
            opacity: barEntered ? 1 : 0,
            transform: barEntered ? 'translateY(0) scale(1)' : 'translateY(-14px) scale(0.94)',
            transition:
              'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <button
            type="button"
            onClick={handleBarClick}
            disabled={!activeAppt}
            aria-label="الانتقال إلى بطاقة الموعد"
            style={{
              width: '100%',
              border: `1px solid ${mobileTheme.barBorder}`,
              borderRadius: '999px',
              padding: '11px 14px 11px 12px',
              background: mobileTheme.barBg,
              boxShadow: mobileTheme.barShadow,
              cursor: activeAppt ? 'pointer' : 'not-allowed',
              textAlign: 'left',
              direction: 'ltr',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <span
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(120% 80% at 10% 0%, rgba(255,255,255,0.22), transparent 45%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '10px',
                position: 'relative',
                zIndex: 1,
                direction: 'ltr',
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: '46px',
                  height: '46px',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background:
                    'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95), rgba(220,252,231,0.2) 42%, rgba(34,197,94,0.35) 100%)',
                  boxShadow:
                    '0 0 0 2px rgba(255,255,255,0.55), 0 0 22px rgba(52, 211, 153, 0.65), 0 0 44px rgba(34, 197, 94, 0.35)',
                  color: '#15803d',
                }}
              >
                <Radio size={26} strokeWidth={2.6} />
              </div>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  textAlign: 'right',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                  <MarqueeText
                    text={activeAppt ? activeAppt.customerName : 'لا يوجد موعد في هذا القسم'}
                    dir="ltr"
                    containerStyle={{
                      flex: 1,
                      minWidth: 0,
                      fontSize: '15px',
                      fontWeight: 800,
                      color: '#fffdf8',
                      letterSpacing: '0.01em',
                    }}
                    style={{
                      fontSize: '15px',
                      fontWeight: 800,
                      color: '#fffdf8',
                    }}
                  />
                </div>
                <div
                  dir="ltr"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: mobileTheme.accent,
                  }}
                >
                  <span style={{ opacity: 0.92 }}>
                    {activeAppt
                      ? formatTimeRange(activeAppt.startTime, activeAppt.endTime)
                      : '—'}
                  </span>
                  {showLiveRow && (
                    <>
                      <span style={{ opacity: 0.55 }}>|</span>
                      <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800 }}>
                        {liveClock.primary}
                      </span>
                      {liveClock.secondary ? (
                        <span style={{ fontSize: '11px', opacity: 0.9 }}>{liveClock.secondary}</span>
                      ) : null}
                    </>
                  )}
                </div>
                <div style={{ marginTop: '2px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontWeight: 800,
                      background: 'rgba(0,0,0,0.18)',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.22)',
                    }}
                  >
                    {statusText}
                  </span>
                </div>
              </div>

              <ChevronRight
                size={20}
                strokeWidth={2.2}
                style={{ flexShrink: 0, color: 'rgba(255,255,255,0.88)' }}
              />
            </div>
          </button>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px', pointerEvents: 'auto' }}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleMobileToggle();
              }}
              disabled={!canToggle}
              aria-label={switchLabel}
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '999px',
                border: `3px solid ${switchVisual.ring}`,
                background: switchVisual.fill,
                color: '#fff',
                fontWeight: 900,
                fontSize: '13px',
                letterSpacing: '0.02em',
                cursor: canToggle ? 'pointer' : 'not-allowed',
                opacity: canToggle ? 1 : 0.45,
                boxShadow:
                  '0 14px 32px rgba(15, 23, 42, 0.35), inset 0 2px 0 rgba(255,255,255,0.22)',
                transform: spinning ? 'rotate(360deg) scale(0.94)' : 'rotate(0deg) scale(1)',
                transition: spinning
                  ? 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  : 'transform 0.22s ease, box-shadow 0.22s ease',
              }}
            >
              {switchLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  wrap: {
    marginBottom: '20px',
    padding: '14px 16px',
    borderRadius: '20px',
    background: 'linear-gradient(145deg, #fffdfb 0%, #faf6f1 100%)',
    border: '1px solid rgba(180, 140, 110, 0.22)',
    boxShadow: '0 12px 32px rgba(44, 34, 28, 0.08)',
  },
  toggleRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '12px',
    flexWrap: 'wrap',
  },
  seg: {
    flex: '1 1 140px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px 14px',
    borderRadius: '999px',
    border: '1px solid rgba(180, 140, 110, 0.25)',
    background: '#fff',
    fontSize: '13px',
    fontWeight: 800,
    color: '#5c4030',
    cursor: 'pointer',
    transition:
      'transform 0.16s ease, box-shadow 0.22s ease, border-color 0.2s ease, opacity 0.2s ease',
  },
  segOn: {
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#fff',
    borderColor: 'transparent',
    boxShadow: '0 10px 26px rgba(184, 119, 74, 0.38)',
  },
  segIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '10px',
    background: 'rgba(184, 119, 74, 0.12)',
    color: '#8a4a2a',
    transition: 'box-shadow 0.3s ease, filter 0.3s ease',
  },
  segIconGlow: {
    boxShadow:
      '0 0 14px rgba(255, 200, 120, 0.55), 0 0 28px rgba(255, 160, 80, 0.25)',
    filter: 'drop-shadow(0 0 6px rgba(255, 220, 160, 0.7))',
    background: 'rgba(255, 255, 255, 0.22)',
    color: '#fff',
  },
  badgeMuted: {
    fontSize: '11px',
    fontWeight: 700,
    opacity: 0.75,
    marginRight: '4px',
  },
  detailCard: {
    width: '100%',
    textAlign: 'right',
    direction: 'rtl',
    padding: '14px 16px',
    borderRadius: '16px',
    border: '1px solid rgba(180, 140, 110, 0.2)',
    background: 'linear-gradient(180deg, #ffffff 0%, #fdf9f5 100%)',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.25s ease, border-color 0.2s ease',
    boxShadow: '0 6px 18px rgba(44, 34, 28, 0.06)',
  },
  detailTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
  },
  detailGlowIcon: {
    flexShrink: 0,
    width: '44px',
    height: '44px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background:
      'linear-gradient(145deg, rgba(255, 220, 180, 0.5) 0%, rgba(255, 180, 120, 0.35) 100%)',
    color: '#7a3d1a',
    boxShadow:
      '0 0 18px rgba(255, 190, 120, 0.45), 0 0 36px rgba(255, 160, 80, 0.2)',
  },
  detailTextCol: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  customer: {
    fontSize: '16px',
    fontWeight: 800,
    color: '#2a2018',
  },
  timeRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#6b5346',
    direction: 'ltr',
    unicodeBidi: 'plaintext',
  },
  chevron: {
    flexShrink: 0,
    color: '#b8774a',
    opacity: 0.9,
  },
  detailBottom: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '10px',
    paddingTop: '10px',
    borderTop: '1px solid rgba(180, 140, 110, 0.15)',
  },
  statusPill: {
    fontSize: '12px',
    fontWeight: 800,
    padding: '5px 12px',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
    color: '#065f46',
    border: '1px solid rgba(52, 211, 153, 0.35)',
  },
  countdown: {
    fontSize: '12px',
    fontWeight: 700,
    color: '#9a4e2e',
    direction: 'rtl',
  },
  emptyDetail: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#8a7a72',
  },
};
