import { useEffect, useState } from "react";
import {
  CalendarDays,
  CalendarClock,
  UserRound,
  Scissors,
  BadgeCheck,
  CheckCheck,
  X,
  UserX,
} from "lucide-react";

function AppointmentsList({
  appointments,
  onUpdateStatus,
  actionLoadingId,
  title = "مواعيد اليوم",
  emptyText = "لا توجد مواعيد ضمن هذا التصنيف حاليًا",
  focusedAppointmentId = null,
  focusedNotificationType = null,
  onDismissFocus,
}) {
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [pressedCardId, setPressedCardId] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 760 : false,
  );

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 760);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!focusedAppointmentId) return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(
        `appointment-card-${focusedAppointmentId}`,
      );

      if (!target) return;

      target.scrollIntoView({
        behavior: "smooth",
        block: isMobile ? "center" : "nearest",
      });
    }, 220);

    return () => window.clearTimeout(timer);
  }, [focusedAppointmentId, isMobile, appointments]);

  const getPressHandlers = (buttonKey) => ({
    onMouseDown: () => setPressedButton(buttonKey),
    onMouseUp: () => setPressedButton(null),
    onMouseEnter: () => setHoveredButton(buttonKey),
    onMouseLeave: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
    onTouchStart: () => setPressedButton(buttonKey),
    onTouchEnd: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
  });

  const getPressableStyle = (baseStyle, buttonKey) => ({
    ...baseStyle,
    transition:
      "transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease",
    transform:
      pressedButton === buttonKey
        ? "translateY(3px)"
        : hoveredButton === buttonKey
          ? "translateY(-2px)"
          : "translateY(0)",
    boxShadow:
      pressedButton === buttonKey
        ? "0 3px 8px rgba(0,0,0,0.16)"
        : hoveredButton === buttonKey
          ? "0 12px 22px rgba(0,0,0,0.12)"
          : baseStyle.boxShadow || "0 6px 12px rgba(0,0,0,0.08)",
    opacity: hoveredButton === buttonKey ? 0.98 : 1,
  });

  const handleAction = (appointmentId, status) => {
    if (!onUpdateStatus) return;

    onUpdateStatus(appointmentId, status);

    const dismissStatuses =
      focusedNotificationType === "new_appointment_booked"
        ? ["confirmed", "checked_in", "no_show", "cancelled"]
        : ["checked_in", "no_show", "cancelled"];

    if (dismissStatuses.includes(status)) {
      setPressedCardId(null);
      setHoveredCardId(null);

      window.setTimeout(() => {
        onDismissFocus?.();
      }, 120);
    }
  };

  return (
    <>
      <section
        style={{
          ...styles.sectionCard,
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? "translateY(0)" : "translateY(18px)",
          transition: "opacity 0.45s ease, transform 0.45s ease",
          position: "relative",
          overflow: "visible",
          zIndex: "auto",
        }}
      >
        <div style={styles.headerRow}>
          <div style={styles.titleWrap}>
            <span style={styles.titleIconWrap}>
              <CalendarDays size={20} strokeWidth={2.4} />
            </span>
            <h2 style={styles.sectionTitle}>{title}</h2>
          </div>
        </div>

        {appointments.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyStateIconWrap}>
              <CalendarDays size={22} strokeWidth={2.4} />
            </div>
            <div style={styles.emptyStateTextWrap}>
              <p style={styles.emptyStateTitle}>لا توجد مواعيد هنا الآن</p>
              <p style={styles.emptyStateSubtitle}>{emptyText}</p>
            </div>
          </div>
        ) : (
          <div style={styles.listWrap}>
            {appointments.map((appointment, index) => {
              const isLoading = actionLoadingId === appointment.id;
              const isHovered = hoveredCardId === appointment.id;
              const isPressed = pressedCardId === appointment.id;
              const isFocused = focusedAppointmentId === appointment.id;

              const hasFocusOverlay = Boolean(focusedAppointmentId);
              const finalTransform = isFocused
                ? "translateY(-2px) scale(1.045)"
                : isPressed
                  ? "translateY(3px)"
                  : isHovered
                    ? "translateY(-6px)"
                    : "translateY(0)";

              return (
                <div
                  id={`appointment-card-${appointment.id}`}
                  key={appointment.id}
                  style={{
                    ...styles.appointmentItem,
                    ...(isMobile ? styles.appointmentItemMobile : {}),
                    position: "relative",
                    zIndex: isFocused ? 20 : hasFocusOverlay ? 1 : "auto",

                    transform: animateIn ? finalTransform : "translateY(20px)",
                    opacity: animateIn ? (hasFocusOverlay && !isFocused ? 0.5 : 1) : 0,
                    filter: hasFocusOverlay && !isFocused ? 'blur(4px)' : 'none',
                    boxShadow: isFocused
                      ? "0 30px 70px rgba(34, 24, 18, 0.2), 0 0 0 1px rgba(200, 150, 90, 0.26), 0 0 46px rgba(255, 210, 150, 0.14), inset 0 1px 0 rgba(255,255,255,0.7)"
                      : isPressed
                        ? "0 8px 16px rgba(0,0,0,0.12)"
                        : isHovered
                          ? "0 18px 34px rgba(0,0,0,0.12)"
                          : "0 8px 18px rgba(0,0,0,0.05)",
                    borderColor: isFocused
                      ? "rgba(184, 119, 74, 0.42)"
                      : isHovered
                        ? "rgba(180, 140, 110, 0.28)"
                        : "rgba(74, 52, 40, 0.1)",
                    backgroundColor: isFocused
                      ? "#fffdfb"
                      : isHovered
                        ? "#fffdfb"
                        : "#fdfcfa",
                    transition:
                      "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s ease, box-shadow 0.35s ease, border-color 0.25s ease, background-color 0.25s ease, filter 0.35s ease",
                    transitionDelay: `${index * 0.08}s`,
                  }}
                  onMouseEnter={() => setHoveredCardId(appointment.id)}
                  onMouseLeave={() => {
                    setHoveredCardId(null);
                    setPressedCardId(null);
                  }}
                  onMouseDown={(e) => {
                    const el = e?.target;
                    if (el && el.closest && el.closest("button")) return;
                    setPressedCardId(appointment.id);
                  }}
                  onMouseUp={() => setPressedCardId(null)}
                  onTouchStart={(e) => {
                    const el = e?.target;
                    if (el && el.closest && el.closest("button")) return;
                    setPressedCardId(appointment.id);
                  }}
                  onTouchEnd={() => setPressedCardId(null)}
                >
                                  {isFocused ? (
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      inset: '0 auto 0 0',
                      width: '5px',
                      borderRadius: '24px 0 0 24px',
                      background:
                        'linear-gradient(180deg, rgba(184,119,74,0.95) 0%, rgba(234,179,120,0.92) 50%, rgba(184,119,74,0.95) 100%)',
                      boxShadow:
                        '0 0 18px rgba(184,119,74,0.28), 0 0 34px rgba(255,210,150,0.16)',
                    }}
                  />
                ) : null}
                                {isFocused ? (
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '24px',
                      background:
                        'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.14) 28%, transparent 58%)',
                      transform: 'translateX(-120%)',
                      animation: 'focused-card-sheen 4.8s ease-in-out infinite',
                      pointerEvents: 'none',
                    }}
                  />
                ) : null}
                  <div
                    style={{
                      ...styles.statusSide,
                      ...(isMobile ? styles.statusSideMobile : {}),
                    }}
                  >
                    <span style={getStatusStyle(appointment.status)}>
                      {getStatusLabel(appointment.status)}
                    </span>
                  </div>

                  <div style={styles.appointmentMain}>
                    <div
                      style={{
                        ...styles.infoTopRow,
                        ...(isMobile ? styles.infoTopRowMobile : {}),
                      }}
                    >
                      <span style={styles.infoBadge}>
                        <UserRound size={16} strokeWidth={2.2} />
                      </span>
                      <p style={styles.customerName}>
                        {appointment.customerName}
                      </p>
                    </div>

                    <div style={styles.detailsBlock}>
                      <p style={styles.detailLine}>
                        <span style={styles.detailIcon}>
                          <Scissors size={16} strokeWidth={2.2} />
                        </span>
                        <span style={styles.detailText}>
                          {appointment.serviceName}
                        </span>
                      </p>

                      <p style={styles.detailLine}>
                        <span style={styles.detailIcon}>
                          <CalendarClock size={16} strokeWidth={2.2} />
                        </span>
                        <span style={styles.detailText}>
                          {appointment.startTime} - {appointment.endTime}
                        </span>
                      </p>

                      {appointment.appointmentDate && (
                        <p style={styles.detailLine}>
                          <span style={styles.detailIcon}>
                            <CalendarDays size={16} strokeWidth={2.2} />
                          </span>
                          <span style={styles.detailText}>
                            {appointment.appointmentDate}
                          </span>
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        ...styles.actionsRow,
                        ...(isMobile ? styles.actionsRowMobile : {}),
                      }}
                    >
                      <button
                        type="button"
                        style={getPressableStyle(
                          {
                            ...styles.actionButton,
                            ...styles.confirmButton,
                            ...(isMobile ? styles.actionButtonMobile : {}),
                          },
                          `confirm-${appointment.id}`,
                        )}
                        {...getPressHandlers(`confirm-${appointment.id}`)}
                        onClick={() =>
                          handleAction(appointment.id, "confirmed")
                        }
                        disabled={isLoading}
                      >
                        <span style={styles.buttonContent}>
                          <BadgeCheck size={16} strokeWidth={2.4} />
                          <span>{isLoading ? "جاري التنفيذ..." : "تأكيد"}</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        style={getPressableStyle(
                          {
                            ...styles.actionButton,
                            ...styles.doneButton,
                            ...(isMobile ? styles.actionButtonMobile : {}),
                          },
                          `done-${appointment.id}`,
                        )}
                        {...getPressHandlers(`done-${appointment.id}`)}
                        onClick={() =>
                          handleAction(appointment.id, "checked_in")
                        }
                        disabled={isLoading}
                      >
                        <span style={styles.buttonContent}>
                          <CheckCheck size={16} strokeWidth={2.4} />
                          <span>
                            {isLoading ? "جاري التنفيذ..." : "تسجيل حضور"}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        style={getPressableStyle(
                          {
                            ...styles.actionButton,
                            ...styles.noShowButton,
                            ...(isMobile ? styles.actionButtonMobile : {}),
                          },
                          `no-show-${appointment.id}`,
                        )}
                        {...getPressHandlers(`no-show-${appointment.id}`)}
                        onClick={() => handleAction(appointment.id, "no_show")}
                        disabled={isLoading}
                      >
                        <span style={styles.buttonContent}>
                          <UserX size={16} strokeWidth={2.4} />
                          <span>
                            {isLoading ? "جاري التنفيذ..." : "عدم حضور"}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        style={getPressableStyle(
                          {
                            ...styles.actionButton,
                            ...styles.cancelButton,
                            ...(isMobile ? styles.actionButtonMobile : {}),
                          },
                          `cancel-${appointment.id}`,
                        )}
                        {...getPressHandlers(`cancel-${appointment.id}`)}
                        onClick={() =>
                          handleAction(appointment.id, "cancelled")
                        }
                        disabled={isLoading}
                      >
                        <span style={styles.buttonContent}>
                          <X size={16} strokeWidth={2.4} />
                          <span>{isLoading ? "جاري التنفيذ..." : "إلغاء"}</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}

function getStatusLabel(status) {
  if (status === "booked") return "محجوز";
  if (status === "confirmed") return "مؤكد";
  if (status === "cancelled") return "ملغي";
  if (status === "no_show") return "لم يحضر";
  if (status === "done") return "منجز";
  return "غير معروف";
}

function getStatusStyle(status) {
  const baseStyle = {
    ...styles.statusBadge,
  };

  if (status === "confirmed") {
    return {
      ...baseStyle,
      background: "linear-gradient(135deg, #e8f2ec 0%, #d4e8dc 100%)",
      color: "#1e4a36",
      border: "1px solid rgba(100, 150, 120, 0.35)",
    };
  }

  if (status === "cancelled") {
    return {
      ...baseStyle,
      background: "linear-gradient(135deg, #f8e9e8 0%, #efd5d3 100%)",
      color: "#7a2e2a",
      border: "1px solid rgba(200, 120, 110, 0.35)",
    };
  }

  if (status === "no_show") {
    return {
      ...baseStyle,
      background: "linear-gradient(135deg, #faf3eb 0%, #f0e0d0 100%)",
      color: "#6b3d28",
      border: "1px solid rgba(200, 150, 110, 0.4)",
    };
  }

  if (status === "done") {
    return {
      ...baseStyle,
      background: "linear-gradient(135deg, #e8eef6 0%, #d6e2f0 100%)",
      color: "#2c4f78",
      border: "1px solid rgba(120, 150, 190, 0.4)",
    };
  }

  return {
    ...baseStyle,
    background: "linear-gradient(135deg, #f2eef8 0%, #e6dff0 100%)",
    color: "#4c3d66",
    border: "1px solid rgba(150, 130, 180, 0.35)",
  };
}

const styles = {
  sectionCard: {
    background: "linear-gradient(180deg, #ffffff 0%, #fdfcfa 100%)",
    borderRadius: "30px",
    padding: "24px",
    border: "1px solid rgba(74, 52, 40, 0.08)",
    boxShadow:
      "0 20px 44px rgba(44, 34, 28, 0.08), 0 0 0 1px rgba(255,255,255,0.6) inset",
  },

  headerRow: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },

    titleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background:
      'linear-gradient(180deg, rgba(250, 244, 238, 0.98) 0%, rgba(246, 238, 230, 0.94) 100%)',
    border: '1px solid rgba(180, 130, 90, 0.16)',
    borderRadius: '18px',
    padding: '11px 16px',
    boxShadow:
      '0 10px 24px rgba(184, 119, 74, 0.08), 0 0 0 1px rgba(255,255,255,0.55) inset',
  },

    titleIconWrap: {
    width: '38px',
    height: '38px',
    borderRadius: '13px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #8f4e2c 0%, #b86a3d 55%, #a85c34 100%)',
    color: '#fffbf7',
    flexShrink: 0,
    boxShadow:
      '0 10px 20px rgba(62, 38, 26, 0.16), 0 0 18px rgba(184, 119, 74, 0.12)',
  },

  sectionTitle: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 800,
    color: '#2a2018',
    letterSpacing: '-0.02em',
  },

  emptyState: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "14px",
    textAlign: "right",
    padding: "26px 20px",
    borderRadius: "22px",
    background:
      "linear-gradient(180deg, rgba(250,246,241,0.96) 0%, rgba(246,240,233,0.92) 100%)",
    border: "1px dashed rgba(120, 90, 70, 0.2)",
    color: "#6b5d52",
    fontSize: "15px",
  },

  listWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  appointmentItem: {
    border: "1px solid #eef0f2",
    borderRadius: "24px",
    padding: "18px",
    display: "flex",
    alignItems: "stretch",
    gap: "16px",
    overflow: "hidden",
    boxSizing: "border-box",
    width: "100%",
  },

    appointmentItemMobile: {
    flexDirection: "column",
    gap: "16px",
    padding: "16px",
  },

  statusSide: {
    width: "120px",
    minWidth: "120px",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: "2px",
  },

  statusSideMobile: {
    width: "100%",
    minWidth: "100%",
    justifyContent: "flex-start",
    paddingTop: 0,
  },

  emptyStateIconWrap: {
    width: "52px",
    height: "52px",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(145deg, rgba(250,236,224,0.95) 0%, rgba(244,226,210,0.92) 100%)",
    color: "#8a4a2a",
    boxShadow: "0 12px 24px rgba(184, 119, 74, 0.12)",
    flexShrink: 0,
  },

  emptyStateTextWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    minWidth: 0,
  },

  emptyStateTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 800,
    color: "#2a2018",
  },

  emptyStateSubtitle: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 600,
    color: "#8a7a72",
    lineHeight: 1.7,
  },

  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },

  appointmentMain: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  infoTopRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: 0,
  },

  infoTopRowMobile: {
    alignItems: "flex-start",
  },

  infoBadge: {
    width: "40px",
    height: "40px",
    minWidth: "40px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(250, 236, 224, 0.9)",
    color: "#5c4030",
    border: "1px solid rgba(200, 160, 120, 0.25)",
  },

  customerName: {
    margin: 0,
    fontSize: "19px",
    fontWeight: 700,
    color: "#2a2018",
    lineHeight: 1.5,
    wordBreak: "break-word",
  },

  detailsBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    minWidth: 0,
  },

  detailLine: {
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#374151",
    fontSize: "15px",
    lineHeight: 1.6,
    minWidth: 0,
  },

  detailIcon: {
    width: "34px",
    height: "34px",
    minWidth: "34px",
    borderRadius: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(248, 242, 236, 0.95)",
    color: "#6b4f3e",
    border: "1px solid rgba(200, 170, 140, 0.22)",
  },

  detailText: {
    minWidth: 0,
    wordBreak: "break-word",
  },

  actionsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "flex-start",
    marginTop: "2px",
  },

  actionsRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: "10px",
  },

  actionButton: {
    border: "none",
    borderRadius: "14px",
    padding: "12px 14px",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    minHeight: "46px",
  },

    actionButtonMobile: {
    width: "100%",
    minHeight: "48px",
  },

  confirmButton: {
    background: "linear-gradient(135deg, #3d7a5c 0%, #2f5f47 100%)",
    color: "#ffffff",
    boxShadow: "0 8px 20px rgba(40, 88, 64, 0.22)",
  },

  doneButton: {
    background: "linear-gradient(135deg, #4a6fa8 0%, #3d5d8c 100%)",
    color: "#ffffff",
    boxShadow: "0 8px 20px rgba(50, 80, 120, 0.22)",
  },

  noShowButton: {
    background: "linear-gradient(135deg, #c2783a 0%, #a8652e 100%)",
    color: "#fffbf7",
    boxShadow: "0 8px 20px rgba(140, 88, 44, 0.24)",
  },

  cancelButton: {
    background: "linear-gradient(135deg, #c9544a 0%, #a8423a 100%)",
    color: "#ffffff",
    boxShadow: "0 8px 20px rgba(140, 56, 48, 0.22)",
  },

  buttonContent: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
    textAlign: "center",
  },
};

export default AppointmentsList;
