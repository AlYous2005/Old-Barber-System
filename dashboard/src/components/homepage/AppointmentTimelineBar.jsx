import { useEffect, useMemo, useState } from "react";
import {
  Clock3,
  Sparkles,
  UserRound,
  ChevronRight,
  Radio,
  MoveHorizontal,
} from "lucide-react";
import MarqueeText from "./MarqueeText";
import {
  pickCurrentAndUpcoming,
  parseAppointmentDateTime,
  formatTimeUntil,
  timelineStatusLabel,
  formatLiveAppointmentClock,
} from "../../utils/appointments/appointmentTimeline";

const MOBILE_MAX = 900;

function formatTimeRange(startTime, endTime) {
  const s = startTime != null ? String(startTime).slice(0, 5) : "—";
  const e = endTime != null ? String(endTime).slice(0, 5) : "—";
  return `${s} – ${e}`;
}

const MOBILE_THEME = {
  current: {
    barBg: "linear-gradient(135deg, #9b6035 0%, #c98b53 52%, #e7b679 100%)",
    barBorder: "rgba(255, 233, 205, 0.54)",
    barShadow:
      "0 -2px 0 rgba(255,255,255,0.3) inset, 0 16px 36px rgba(120, 62, 28, 0.22), 0 8px 16px rgba(62, 38, 22, 0.16)",
    accent: "#fde68a",
    timer: "#d9f99d",
    badgeBg:
      "linear-gradient(135deg, rgba(101,163,13,0.96) 0%, rgba(132,204,22,0.92) 100%)",
    badgeGlow: "0 0 16px rgba(132,204,22,0.24)",
    radarRing: "rgba(190, 242, 100, 0.28)",
    radarInner: "rgba(190, 242, 100, 0.22)",
    radarGlow:
      "0 0 0 2px rgba(255,255,255,0.55), 0 0 22px rgba(132,204,22,0.42), 0 0 42px rgba(163,230,53,0.14)",
  },
  upcoming: {
    barBg: "linear-gradient(135deg, #114e79 0%, #0e6ba8 48%, #42bff8 100%)",
    barBorder: "rgba(186, 230, 253, 0.5)",
    barShadow:
      "0 -2px 0 rgba(255,255,255,0.24) inset, 0 16px 36px rgba(12, 74, 110, 0.22), 0 8px 16px rgba(15, 52, 96, 0.16)",
    accent: "#bae6fd",
    timer: "#bae6fd",
    badgeBg:
      "linear-gradient(135deg, rgba(14,116,144,0.96) 0%, rgba(56,189,248,0.9) 100%)",
    badgeGlow: "0 0 16px rgba(56,189,248,0.2)",
    radarRing: "rgba(125, 211, 252, 0.26)",
    radarInner: "rgba(125, 211, 252, 0.2)",
    radarGlow:
      "0 0 0 2px rgba(255,255,255,0.55), 0 0 22px rgba(56,189,248,0.36), 0 0 42px rgba(125,211,252,0.12)",
  },
};

const MOBILE_PEER_CIRCLE = {
  upcoming: {
    ring: "rgba(56, 189, 248, 0.95)",
    fill: "linear-gradient(145deg, #0ea5e9 0%, #0369a1 100%)",
  },
  current: {
    ring: "rgba(251, 191, 36, 0.95)",
    fill: "linear-gradient(145deg, #b45309 0%, #d97706 52%, #fbbf24 100%)",
  },
};

export default function AppointmentTimelineBar({
  appointments,
  todayYmd,
  mode,
  onModeChange,
  onActivateAppointment,
  mobileLayout = "embedded",
}) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= MOBILE_MAX : false,
  );
  const [barEntered, setBarEntered] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [tick, setTick] = useState(0);
  const [hoverSeg, setHoverSeg] = useState(null);

  const [isSwitching, setIsSwitching] = useState(false);
  const [phase, setPhase] = useState("idle");
  const [displayMode, setDisplayMode] = useState(mode);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= MOBILE_MAX);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setDisplayMode(mode);
  }, [mode]);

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
    [appointments, todayYmd, now],
  );

  const activeAppt = displayMode === "current" ? current : upcoming;

  const startDt =
    activeAppt &&
    parseAppointmentDateTime(
      activeAppt.appointmentDate || todayYmd,
      activeAppt.startTime,
    );
  const endDt =
    activeAppt &&
    parseAppointmentDateTime(
      activeAppt.appointmentDate || todayYmd,
      activeAppt.endTime,
    );

  const timeUntil =
    displayMode === "upcoming" && startDt ? formatTimeUntil(startDt) : null;

  const inWindow =
    activeAppt &&
    (() => {
      const s = parseAppointmentDateTime(
        activeAppt.appointmentDate || todayYmd,
        activeAppt.startTime,
      );
      const e = parseAppointmentDateTime(
        activeAppt.appointmentDate || todayYmd,
        activeAppt.endTime,
      );
      return s && e && now >= s && now <= e;
    })();

  const liveClock =
    activeAppt && startDt && endDt
      ? formatLiveAppointmentClock(now, startDt, endDt)
      : { primary: "—" };

  const statusText = activeAppt
    ? timelineStatusLabel(activeAppt.status, {
        isActiveWindow: displayMode === "current" && !!inWindow,
      })
    : displayMode === "current"
      ? "جارية"
      : "قادم";

  const handleSegment = (nextMode) => {
    if (nextMode === displayMode || isSwitching) return;

    setIsSwitching(true);

    window.setTimeout(() => {
      setDisplayMode(nextMode);
      onModeChange(nextMode);

      window.setTimeout(() => {
        setIsSwitching(false);
      }, 220);
    }, 170);
  };

  const handleBarClick = () => {
    if (activeAppt)
      onActivateAppointment(activeAppt.id, { scroll: true, focus: true });
  };

  const handleMobileToggle = () => {
    const next = displayMode === "current" ? "upcoming" : "current";
    const target = next === "current" ? current : upcoming;
    if (!target || isSwitching) return;

    setIsSwitching(true);
    setSpinning(true);

    // Phase 1: separation
    setPhase("separating");

    setTimeout(() => {
      // Phase 2: switch
      setDisplayMode(next);
      onModeChange(next);
      setPhase("switching");

      setTimeout(() => {
        // Phase 3: re-enter
        setPhase("entering");
        setSpinning(false);

        setTimeout(() => {
          setPhase("idle");
          setIsSwitching(false);
        }, 220);
      }, 120);
    }, 160);
  };

  const segCurrent = displayMode === "current";
  const segUpcoming = displayMode === "upcoming";

  const mobileTheme =
    MOBILE_THEME[displayMode === "current" ? "current" : "upcoming"];
  const switchVisual =
    MOBILE_PEER_CIRCLE[displayMode === "current" ? "upcoming" : "current"];
  const switchLabel = displayMode === "current" ? "القادم" : "الحالي";

  const mobileContentTransitionStyle = {
    transform:
      phase === "separating"
        ? "translateY(-22px) scale(1.04)"
        : phase === "entering"
          ? "translateY(0) scale(1)"
          : "translateY(0) scale(1)",
    opacity: phase === "separating" ? 0.2 : phase === "entering" ? 1 : 1,
    transition:
      "transform 0.26s cubic-bezier(0.22,1,0.36,1), opacity 0.22s ease",
  };

  if (!isMobile) {
    return (
      <section style={styles.wrap} aria-label="الخط الزمني للمواعيد">
        <div style={styles.wrapGlow} aria-hidden />
        <div style={styles.toggleRow}>
          <button
            type="button"
            style={{
              ...styles.seg,
              ...(segCurrent ? styles.segOn : {}),
              opacity: !current ? 0.5 : 1,
              cursor: !current ? "not-allowed" : "pointer",
              boxShadow:
                hoverSeg === "cur" && !segCurrent && current
                  ? "0 8px 20px rgba(74, 52, 40, 0.12)"
                  : segCurrent
                    ? "0 14px 30px rgba(184, 119, 74, 0.28), 0 0 0 1px rgba(255,255,255,0.08) inset"
                    : "0 2px 8px rgba(15, 23, 42, 0.06)",
            }}
            onMouseEnter={() => setHoverSeg("cur")}
            onMouseLeave={() => setHoverSeg(null)}
            onClick={() => handleSegment("current")}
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
              cursor: !upcoming ? "not-allowed" : "pointer",
              boxShadow:
                hoverSeg === "up" && !segUpcoming && upcoming
                  ? "0 8px 20px rgba(74, 52, 40, 0.12)"
                  : segUpcoming
                    ? "0 14px 30px rgba(184, 119, 74, 0.28), 0 0 0 1px rgba(255,255,255,0.08) inset"
                    : "0 2px 8px rgba(15, 23, 42, 0.06)",
            }}
            onMouseEnter={() => setHoverSeg("up")}
            onMouseLeave={() => setHoverSeg(null)}
            onClick={() => handleSegment("upcoming")}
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
          style={{
            ...styles.detailCard,
            transform: activeAppt ? "translateY(0)" : "translateY(0)",
            filter: activeAppt ? "none" : "saturate(0.9)",
          }}
          onClick={handleBarClick}
          disabled={!activeAppt}
          aria-label="الانتقال إلى بطاقة الموعد"
        >
          <span
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.18) 30%, transparent 60%)",
              transform: "translateX(-120%)",
              animation: activeAppt
                ? "timeline-card-sheen 5.8s ease-in-out infinite"
                : "none",
              pointerEvents: "none",
            }}
          />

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
                    containerStyle={{ maxWidth: "100%" }}
                    style={styles.customer}
                  />
                  <span style={styles.timeRow}>
                    <Clock3
                      size={14}
                      strokeWidth={2.2}
                      style={{ opacity: 0.85 }}
                    />
                    {formatTimeRange(activeAppt.startTime, activeAppt.endTime)}
                  </span>
                </div>
                <ChevronRight
                  size={20}
                  strokeWidth={2.2}
                  style={styles.chevron}
                />
              </div>
              <div style={styles.detailBottom}>
                <span style={styles.statusPill}>{statusText}</span>
                {timeUntil && <span style={styles.countdown}>{timeUntil}</span>}
              </div>
            </>
          ) : (
            <span style={styles.emptyDetail}>
              لا توجد مواعيد مطابقة لهذا القسم اليوم
            </span>
          )}
        </button>
      </section>
    );
  }

  const canToggle = displayMode === "current" ? !!upcoming : !!current;
  const showLiveRow = !!activeAppt && !!startDt && !!endDt;

  const mobileOuterStyle =
    mobileLayout === "embedded"
      ? {
          position: "relative",
          width: "100%",
          zIndex: 75,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
          marginBottom: "10px",
        }
      : {
          position: "fixed",
          left: 0,
          right: 0,
          top: "calc(82px + env(safe-area-inset-top, 0px))",
          zIndex: 79,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        };

    return (
    <>
      {mobileLayout === "fixed" ? (
        <div
          aria-hidden
          style={{
            height: "calc(118px + env(safe-area-inset-top, 0px))",
            flexShrink: 0,
            pointerEvents: "none",
          }}
        />
      ) : null}

      {!isMobile ? (
        <section style={styles.wrap} aria-label="الخط الزمني للمواعيد">
          <div style={styles.wrapGlow} aria-hidden />

          <div style={styles.toggleRow}>
            <button
              type="button"
              style={{
                ...styles.seg,
                ...(segCurrent ? styles.segOn : {}),
                opacity: !current ? 0.5 : 1,
                cursor: !current ? "not-allowed" : "pointer",
                boxShadow:
                  hoverSeg === "cur" && !segCurrent && current
                    ? "0 8px 20px rgba(74, 52, 40, 0.12)"
                    : segCurrent
                      ? "0 14px 30px rgba(184, 119, 74, 0.28), 0 0 0 1px rgba(255,255,255,0.08) inset"
                      : "0 2px 8px rgba(15, 23, 42, 0.06)",
              }}
              onMouseEnter={() => setHoverSeg("cur")}
              onMouseLeave={() => setHoverSeg(null)}
              onClick={() => handleSegment("current")}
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
                cursor: !upcoming ? "not-allowed" : "pointer",
                boxShadow:
                  hoverSeg === "up" && !segUpcoming && upcoming
                    ? "0 8px 20px rgba(74, 52, 40, 0.12)"
                    : segUpcoming
                      ? "0 14px 30px rgba(184, 119, 74, 0.28), 0 0 0 1px rgba(255,255,255,0.08) inset"
                      : "0 2px 8px rgba(15, 23, 42, 0.06)",
              }}
              onMouseEnter={() => setHoverSeg("up")}
              onMouseLeave={() => setHoverSeg(null)}
              onClick={() => handleSegment("upcoming")}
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
            style={{
              ...styles.detailCard,
              transform: activeAppt ? "translateY(0)" : "translateY(0)",
              filter: activeAppt ? "none" : "saturate(0.9)",
            }}
            onClick={handleBarClick}
            disabled={!activeAppt}
            aria-label="الانتقال إلى بطاقة الموعد"
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.18) 30%, transparent 60%)",
                transform: "translateX(-120%)",
                animation: activeAppt
                  ? "timeline-card-sheen 5.8s ease-in-out infinite"
                  : "none",
                pointerEvents: "none",
              }}
            />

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
                      containerStyle={{ maxWidth: "100%" }}
                      style={styles.customer}
                    />
                    <span style={styles.timeRow}>
                      <Clock3
                        size={14}
                        strokeWidth={2.2}
                        style={{ opacity: 0.85 }}
                      />
                      {formatTimeRange(activeAppt.startTime, activeAppt.endTime)}
                    </span>
                  </div>
                  <ChevronRight
                    size={20}
                    strokeWidth={2.2}
                    style={styles.chevron}
                  />
                </div>

                <div style={styles.detailBottom}>
                  <span style={styles.statusPill}>{statusText}</span>
                  {timeUntil && <span style={styles.countdown}>{timeUntil}</span>}
                </div>
              </>
            ) : (
              <span style={styles.emptyDetail}>
                لا توجد مواعيد مطابقة لهذا القسم اليوم
              </span>
            )}
          </button>
        </section>
      ) : (
        <div style={mobileOuterStyle}>
          <div
            style={{
              pointerEvents: "auto",
              width: "min(calc(100% - 14px), 620px)",
              transformOrigin: "50% 0%",
              opacity: barEntered ? 1 : 0,
              transform: barEntered
                ? "translateY(0) scale(1)"
                : "translateY(-10px) scale(0.975)",
              transition:
                "opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <button
              type="button"
              onClick={handleBarClick}
              disabled={!activeAppt}
              aria-label="الانتقال إلى بطاقة الموعد"
              style={{
                width: "100%",
                border: `1px solid ${mobileTheme.barBorder}`,
                borderRadius: "42px",
                padding: "10px 14px 14px 14px",
                background: mobileTheme.barBg,
                boxShadow: `${mobileTheme.barShadow}, 0 0 0 1px rgba(255,255,255,0.08) inset`,
                cursor: activeAppt ? "pointer" : "not-allowed",
                textAlign: "left",
                direction: "ltr",
                position: "relative",
                overflow: "hidden",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                zIndex: 2,
                transform:
                  phase === "separating"
                    ? "scale(0.96)"
                    : phase === "entering"
                      ? "scale(1)"
                      : "scale(1)",
                filter:
                  phase === "separating"
                    ? "blur(2px) brightness(0.95)"
                    : "none",
                transition:
                  "background 0.34s ease, box-shadow 0.34s ease, border-color 0.34s ease, transform 0.24s ease, filter 0.24s ease",
              }}
            >
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(120% 80% at 10% 0%, rgba(255,255,255,0.18), transparent 45%)",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  minHeight: "104px",
                  display: "grid",
                  gridTemplateColumns: "94px 1fr 28px",
                  alignItems: "center",
                  gap: "10px",
                  direction: "ltr",
                  ...mobileContentTransitionStyle,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    paddingLeft: "2px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "84px",
                      height: "84px",
                      borderRadius: "999px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "radial-gradient(circle at center, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 58%, transparent 72%)",
                    }}
                  >
                    <span
                      aria-hidden
                      style={{
                        position: "absolute",
                        inset: "-10px",
                        borderRadius: "999px",
                        border: `1px dashed ${mobileTheme.radarRing}`,
                        animation: "timeline-radar-ring 3s linear infinite",
                      }}
                    />
                    <span
                      aria-hidden
                      style={{
                        position: "absolute",
                        inset: "7px",
                        borderRadius: "999px",
                        border: `1px solid ${mobileTheme.radarInner}`,
                      }}
                    />
                    <span
                      aria-hidden
                      style={{
                        position: "absolute",
                        width: "76px",
                        height: "76px",
                        borderRadius: "999px",
                        background:
                          displayMode === "current"
                            ? "radial-gradient(circle at center, rgba(190,242,100,0.18) 0%, rgba(132,204,22,0.08) 44%, transparent 72%)"
                            : "radial-gradient(circle at center, rgba(125,211,252,0.2) 0%, rgba(56,189,248,0.08) 44%, transparent 72%)",
                      }}
                    />
                    <div
                      style={{
                        position: "relative",
                        width: "52px",
                        height: "52px",
                        borderRadius: "999px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                          "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95), rgba(220,252,231,0.2) 42%, rgba(34,197,94,0.35) 100%)",
                        boxShadow: mobileTheme.radarGlow,
                        color:
                          displayMode === "current" ? "#65a30d" : "#0284c7",
                        animation: "timeline-radar-pulse 2s ease-in-out infinite",
                      }}
                    >
                      <Radio size={24} strokeWidth={2.6} />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: "4px",
                    paddingInline: "2px",
                    marginTop: "-2px",
                    transform: "translateX(-28px)",
                  }}
                >
                  <div
                    style={{
                      alignSelf: "stretch",
                      display: "flex",
                      justifyContent: "flex-end",
                      marginBottom: "0px",
                      transform: "translateX(50px)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "5px 13px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: 800,
                        color: "#fff",
                        background: mobileTheme.badgeBg,
                        boxShadow: mobileTheme.badgeGlow,
                        transform: isSwitching ? "scale(0.96)" : "scale(1)",
                        transition:
                          "transform 0.22s ease, box-shadow 0.28s ease, background 0.28s ease",
                        border: "1px solid rgba(255,255,255,0.16)",
                      }}
                    >
                      <span
                        aria-hidden
                        style={{
                          width: "9px",
                          height: "9px",
                          borderRadius: "999px",
                          background: "#fff",
                          boxShadow:
                            displayMode === "current"
                              ? "0 0 10px rgba(255,255,255,0.9), 0 0 18px rgba(132,204,22,0.55)"
                              : "0 0 10px rgba(255,255,255,0.88), 0 0 16px rgba(56,189,248,0.45)",
                          animation:
                            "timeline-live-dot 1.8s ease-in-out infinite",
                        }}
                      />
                      {displayMode === "current" ? "جارية" : "قادم"}
                    </span>
                  </div>

                  <MarqueeText
                    text={
                      activeAppt
                        ? activeAppt.customerName
                        : "لا يوجد موعد في هذا القسم"
                    }
                    dir="ltr"
                    containerStyle={{
                      width: "100%",
                      maxWidth: "100%",
                    }}
                    style={{
                      fontSize: "22px",
                      fontWeight: 900,
                      color: "#fffdf8",
                      lineHeight: 1.12,
                      letterSpacing: "-0.02em",
                      textAlign: "center",
                    }}
                  />

                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "rgba(255,255,255,0.82)",
                      opacity: 0.96,
                      marginTop: "3px",
                      letterSpacing: "0.02em",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                    }}
                  >
                    {displayMode === "current"
                      ? "متبقي حتى انتهاء الموعد"
                      : "باقي حتى بدء الموعد"}
                  </div>

                  <div
                    style={{
                      minWidth: "138px",
                      padding: "10px 14px 8px",
                      borderRadius: "24px",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 22px rgba(15,23,42,0.08)",
                      marginTop: "6px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "34px",
                        lineHeight: 1,
                        fontWeight: 900,
                        color: mobileTheme.timer,
                        letterSpacing: "0.02em",
                        fontVariantNumeric: "tabular-nums",
                        textShadow:
                          displayMode === "current"
                            ? "0 0 16px rgba(190,242,100,0.18)"
                            : "0 0 14px rgba(125,211,252,0.16)",
                      }}
                    >
                      {showLiveRow ? liveClock.primary : timeUntil || "—"}
                    </div>

                    {showLiveRow && liveClock.secondary ? (
                      <div
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 700,
                          color: "rgba(255,255,255,0.78)",
                          opacity: 0.95,
                          marginTop: "10px",
                          lineHeight: 1.3,
                        }}
                      >
                        {liveClock.secondary}
                      </div>
                    ) : null}
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      marginTop: "7px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      minHeight: "32px",
                      padding: "6px 14px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fffdf8",
                      fontSize: "12.5px",
                      fontWeight: 800,
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 18px rgba(15, 23, 42, 0.08)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    <Clock3
                      size={13}
                      strokeWidth={2.3}
                      style={{
                        opacity: 0.85,
                        color: "rgba(255,255,255,0.86)",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ opacity: 0.96 }}>
                      {activeAppt ? String(activeAppt.startTime).slice(0, 5) : "—"}
                    </span>
                    <span
                      style={{
                        opacity: 0.55,
                        fontWeight: 700,
                      }}
                    >
                      —
                    </span>
                    <span style={{ opacity: 0.96 }}>
                      {activeAppt ? String(activeAppt.endTime).slice(0, 5) : "—"}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "center",
                  }}
                >
                  <ChevronRight
                    size={24}
                    strokeWidth={2.4}
                    style={{
                      color: "rgba(255,255,255,0.88)",
                      filter: "drop-shadow(0 0 8px rgba(255,255,255,0.14))",
                    }}
                  />
                </div>
              </div>
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "-22px",
                pointerEvents: "auto",
                position: "relative",
                zIndex: 0,
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMobileToggle();
                }}
                disabled={!canToggle}
                aria-label={switchLabel}
                style={{
                  width: "104px",
                  height: "78px",
                  borderRadius: "22px 22px 999px 999px",
                  position: "relative",
                  border: `2px solid ${switchVisual.ring}`,
                  background: switchVisual.fill,
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: "13px",
                  letterSpacing: "0.02em",
                  cursor: canToggle ? "pointer" : "not-allowed",
                  opacity: canToggle ? 1 : 0.45,
                  boxShadow:
                    "0 8px 16px rgba(15, 23, 42, 0.12), inset 0 2px 0 rgba(255,255,255,0.18)",
                  transform: spinning ? "scale(0.96)" : "scale(1)",
                  transition: spinning
                    ? "transform 0.32s ease"
                    : "transform 0.22s ease, box-shadow 0.22s ease, background 0.28s ease, border-color 0.28s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  paddingTop: "8px",
                  zIndex: 2,
                }}
              >
                <MoveHorizontal size={20} strokeWidth={2.4} />
                <span>{switchLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  wrap: {
    marginBottom: "22px",
    padding: "16px 18px",
    borderRadius: "24px",
    background:
      "linear-gradient(145deg, rgba(255,253,251,0.98) 0%, rgba(250,246,241,0.96) 100%)",
    border: "1px solid rgba(180, 140, 110, 0.2)",
    boxShadow:
      "0 18px 40px rgba(44, 34, 28, 0.08), 0 0 0 1px rgba(255,255,255,0.7) inset",
    position: "relative",
    overflow: "hidden",
    isolation: "isolate",
  },
  wrapGlow: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at 20% 0%, rgba(255,210,150,0.14), transparent 34%), radial-gradient(circle at 80% 100%, rgba(184,119,74,0.08), transparent 28%)",
    pointerEvents: "none",
  },
  toggleRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "12px",
    flexWrap: "wrap",
  },
  seg: {
    flex: "1 1 140px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "11px 15px",
    borderRadius: "999px",
    border: "1px solid rgba(180, 140, 110, 0.22)",
    background: "linear-gradient(180deg, #fff 0%, #fdf9f5 100%)",
    fontSize: "13px",
    fontWeight: 800,
    color: "#5c4030",
    cursor: "pointer",
    transition:
      "transform 0.16s ease, box-shadow 0.22s ease, border-color 0.2s ease, opacity 0.2s ease, filter 0.2s ease",
  },
  segOn: {
    background:
      "linear-gradient(135deg, #8f4f2c 0%, #b8774a 52%, #d79b67 100%)",
    color: "#fff",
    borderColor: "rgba(255,255,255,0.12)",
    boxShadow:
      "0 14px 30px rgba(184, 119, 74, 0.28), 0 0 0 1px rgba(255,255,255,0.08) inset",
    filter: "saturate(1.04)",
  },
  segIcon: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    borderRadius: "10px",
    background: "rgba(184, 119, 74, 0.12)",
    color: "#8a4a2a",
    transition: "box-shadow 0.3s ease, filter 0.3s ease",
  },
  segIconGlow: {
    boxShadow:
      "0 0 14px rgba(255, 200, 120, 0.55), 0 0 28px rgba(255, 160, 80, 0.25)",
    filter: "drop-shadow(0 0 6px rgba(255, 220, 160, 0.7))",
    background: "rgba(255, 255, 255, 0.22)",
    color: "#fff",
  },
  badgeMuted: {
    fontSize: "11px",
    fontWeight: 700,
    opacity: 0.75,
    marginRight: "4px",
  },
  detailCard: {
    width: "100%",
    textAlign: "right",
    direction: "rtl",
    padding: "15px 17px",
    borderRadius: "18px",
    border: "1px solid rgba(180, 140, 110, 0.18)",
    background: "linear-gradient(180deg, #ffffff 0%, #fdf9f5 100%)",
    cursor: "pointer",
    transition:
      "transform 0.22s ease, box-shadow 0.25s ease, border-color 0.2s ease, filter 0.22s ease",
    boxShadow:
      "0 10px 24px rgba(44, 34, 28, 0.07), 0 0 0 1px rgba(255,255,255,0.6) inset",
    position: "relative",
    overflow: "hidden",
    willChange: "transform, box-shadow, filter",
  },
  detailTop: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    width: "100%",
  },
  detailGlowIcon: {
    flexShrink: 0,
    width: "44px",
    height: "44px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(145deg, rgba(255, 220, 180, 0.5) 0%, rgba(255, 180, 120, 0.35) 100%)",
    color: "#7a3d1a",
    boxShadow:
      "0 0 18px rgba(255, 190, 120, 0.45), 0 0 36px rgba(255, 160, 80, 0.2)",
  },
  detailTextCol: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  customer: {
    fontSize: "16px",
    fontWeight: 800,
    color: "#2a2018",
  },
  timeRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    fontWeight: 700,
    color: "#6b5346",
    direction: "ltr",
    unicodeBidi: "plaintext",
  },
  chevron: {
    flexShrink: 0,
    color: "#b8774a",
    opacity: 0.9,
  },
  detailBottom: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    marginTop: "10px",
    paddingTop: "10px",
    borderTop: "1px solid rgba(180, 140, 110, 0.15)",
  },
  statusPill: {
    fontSize: "12px",
    fontWeight: 800,
    padding: "5px 12px",
    borderRadius: "999px",
    background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
    color: "#065f46",
    border: "1px solid rgba(52, 211, 153, 0.28)",
    boxShadow:
      "0 8px 18px rgba(52, 211, 153, 0.08), 0 0 0 1px rgba(255,255,255,0.5) inset",
  },
  countdown: {
    fontSize: "12px",
    fontWeight: 800,
    color: "#9a4e2e",
    direction: "rtl",
    textShadow: "0 1px 0 rgba(255,255,255,0.35)",
  },
  emptyDetail: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#8a7a72",
  },
};
