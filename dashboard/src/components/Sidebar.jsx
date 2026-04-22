import { useEffect, useLayoutEffect, useState } from 'react';
import {
  Crown,
  Scissors,
  House,
  CalendarDays,
  Clock3,
  Ban,
  Settings2,
  Menu,
  X,
  Sparkles,
  User2,
  BarChart3,
  LogOut,
} from 'lucide-react';
import MarqueeText from './MarqueeText';

function Sidebar({
  currentPage,
  onChangePage,
  barberProfile,
  barberDisplayName = 'Barber',
  onOpenBarberProfile,
  onLogout,
}) {
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  const safeBarberProfile = {
    name: barberProfile?.name || 'اسم الحلاق',
    image: barberProfile?.profile_image_url || '',
    phone: barberProfile?.phone || '',
    whatsappNumber: barberProfile?.whatsapp_number || '',
    messengerPageId: barberProfile?.messenger_page_id || '',
    address: barberProfile?.address || '',
    bio: barberProfile?.bio || '',
  };

  const navItems = [
    { key: 'home', label: 'الرئيسية', icon: House },
    { key: 'services', label: 'الخدمات', icon: Scissors },
    { key: 'appointments', label: 'المواعيد', icon: CalendarDays },
    { key: 'achievementsSummary', label: 'ملخصات الإنجازات', icon: BarChart3 },
    { key: 'workingHours', label: 'ساعات العمل', icon: Clock3 },
    { key: 'closures', label: 'الإغلاقات الخاصة', icon: Ban },
    { key: 'settings', label: 'اعدادات العمل', icon: Settings2 },
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);

      if (!mobile) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useLayoutEffect(() => {
    const id = 'sidebar-online-dot-keyframes';
    if (document.getElementById(id)) return undefined;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `
      @keyframes barberOnlinePulse {
        0%, 100% {
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.85),
            0 0 0 0 rgba(52, 211, 153, 0.55),
            0 0 12px rgba(52, 211, 153, 0.45),
            0 3px 10px rgba(34, 197, 94, 0.4);
        }
        50% {
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.9),
            0 0 0 7px rgba(52, 211, 153, 0.14),
            0 0 18px rgba(52, 211, 153, 0.38),
            0 4px 14px rgba(34, 197, 94, 0.45);
        }
      }
      .barber-online-dot {
        animation: barberOnlinePulse 2.4s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .barber-online-dot { animation: none; }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  useLayoutEffect(() => {
    const id = 'sidebar-mobile-header-premium';
    if (document.getElementById(id)) return undefined;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `
      @keyframes mobileCrownPresence {
        0%, 100% {
          transform: translateY(0) rotate(-2deg) scale(1);
          filter:
            drop-shadow(0 2px 4px rgba(100, 72, 36, 0.28))
            drop-shadow(0 0 10px rgba(200, 155, 70, 0.22))
            brightness(1);
        }
        33% {
          transform: translateY(-3px) rotate(2.5deg) scale(1.06);
          filter:
            drop-shadow(0 4px 8px rgba(120, 85, 40, 0.35))
            drop-shadow(0 0 16px rgba(212, 170, 80, 0.38))
            brightness(1.06);
        }
        66% {
          transform: translateY(-2px) rotate(-1deg) scale(1.04);
          filter:
            drop-shadow(0 3px 6px rgba(110, 78, 38, 0.32))
            drop-shadow(0 0 12px rgba(190, 145, 65, 0.32))
            brightness(1.04);
        }
      }
      .mobile-crown-animated {
        animation: mobileCrownPresence 5.2s ease-in-out infinite;
        transform-origin: 50% 62%;
        will-change: transform, filter;
      }
      .mobile-barber-name-glow {
        display: inline-block;
        vertical-align: baseline;
        position: relative;
        z-index: 0;
        filter:
          drop-shadow(0 0 2px rgba(255, 235, 190, 0.65))
          drop-shadow(0 0 8px rgba(218, 165, 40, 0.55))
          drop-shadow(0 0 16px rgba(184, 134, 11, 0.35))
          drop-shadow(0 0 28px rgba(160, 110, 40, 0.18))
          drop-shadow(0 1px 0 rgba(255, 248, 220, 0.45));
      }
      @media (prefers-reduced-motion: reduce) {
        .mobile-crown-animated {
          animation: none;
          filter: drop-shadow(0 2px 4px rgba(100, 72, 36, 0.22)) !important;
        }
        .mobile-barber-name-glow {
          filter:
            drop-shadow(0 0 4px rgba(200, 160, 60, 0.3))
            drop-shadow(0 1px 1px rgba(120, 90, 40, 0.2));
        }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  const getPressHandlers = (buttonKey) => ({
    onMouseDown: () => setPressedButton(buttonKey),
    onMouseUp: () => setPressedButton(null),
    onMouseLeave: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
    onMouseEnter: () => setHoveredButton(buttonKey),
    onTouchStart: () => setPressedButton(buttonKey),
    onTouchEnd: () => setPressedButton(null),
  });

  const getNavButtonStyle = (buttonKey, isActive) => {
    const isPressed = pressedButton === buttonKey;
    const isHovered = hoveredButton === buttonKey;

    return {
      ...styles.navItem,
      ...(isActive ? styles.navItemActive : {}),
      background: isActive
        ? 'linear-gradient(135deg, #a1623d 0%, #b8774a 42%, #c99062 100%)'
        : isHovered
          ? 'rgba(255,245,235,0.10)'
          : 'rgba(255,255,255,0.04)',
      color: isActive ? '#fffbf7' : 'rgba(245,238,230,0.92)',
      transform: isPressed
        ? 'translateY(2px)'
        : isHovered
          ? 'translateY(-1px)'
          : 'translateY(0)',
      boxShadow: isPressed
        ? '0 2px 8px rgba(0,0,0,0.25)'
        : isHovered
          ? '0 10px 22px rgba(0,0,0,0.22)'
          : isActive
            ? '0 12px 28px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.15)'
            : '0 4px 12px rgba(0,0,0,0.12)',
      border: isActive
        ? '1px solid rgba(255,220,190,0.35)'
        : '1px solid rgba(255,255,255,0.08)',
    };
  };

  const handlePageChange = (pageKey) => {
    onChangePage(pageKey);

    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
  };

  const renderAvatar = () => {
    if (safeBarberProfile.image) {
      return (
        <img
          src={safeBarberProfile.image}
          alt="صورة الحلاق"
          style={styles.profileAvatarImage}
        />
      );
    }

    return <User2 size={18} strokeWidth={2.2} />;
  };

  return (
    <>
      {isMobile && (
        <div
          style={{
            ...styles.mobileMenuBackdrop,
            opacity: isMobileMenuOpen ? 1 : 0,
            pointerEvents: isMobileMenuOpen ? 'auto' : 'none',
          }}
          aria-hidden
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {isMobile && (
        <div style={styles.mobileTopBar}>
          <button
            type="button"
            style={styles.mobileMenuButton}
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
            }}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div style={styles.mobileTitleWrap} dir="ltr">
            <div style={styles.mobileBrandRow}>
              <span
                className="mobile-crown-animated"
                style={styles.crownIconWrap}
                aria-hidden
              >
                <Crown size={24} strokeWidth={2.1} />
              </span>
              <span style={styles.theBarberLabel}>The Barber </span>
              <span className="mobile-barber-name-glow" style={styles.barberNameGoldMarquee}>
                <MarqueeText
                  text={barberDisplayName}
                  dir="ltr"
                  containerStyle={styles.barberNameMarqueeTrack}
                  style={styles.barberNameGoldInner}
                />
              </span>
            </div>
          </div>

          <div style={styles.profileArea}>
            <div style={styles.profileButtonWrap}>
              <div style={styles.mobileAvatarRoyalFrame}>
                <button
                  type="button"
                  style={styles.mobileProfileButton}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBarberProfile?.();
                  }}
                  aria-label="فتح ملف الحلاق"
                >
                  {renderAvatar()}
                </button>
              </div>

              <span className="barber-online-dot" style={styles.activeStatusDotFramed} />
            </div>
          </div>
        </div>
      )}

      <aside
        style={{
          ...styles.sidebar,
          ...(isMobile ? styles.sidebarMobile : {}),
          ...(isMobile
            ? isMobileMenuOpen
              ? styles.sidebarMobileOpen
              : styles.sidebarMobileClosed
            : {}),
        }}
      >
        <div style={styles.sidebarTop}>
          {!isMobile && (
            <div style={styles.logoBox}>
              <div style={styles.logoGlowPrimary} />
              <div style={styles.logoGlowSecondary} />

              <div style={styles.logoTopRow}>
                <div style={styles.logoIconWrap}>
                  <Crown size={22} strokeWidth={2.35} />
                </div>

                <div style={styles.logoTextWrap} dir="ltr">
                  <div style={styles.desktopBrandRow}>
                    <span style={styles.theBarberLabelDesktop}>The Barber </span>
                    <span style={styles.barberNameGoldDesktop}>{barberDisplayName}</span>
                  </div>
                </div>
              </div>

              <div style={styles.logoDivider} />

              <div style={styles.logoBottomRow}>
                <span style={styles.logoBadge}>
                  <Sparkles size={14} strokeWidth={2.4} />
                  <span>Professional Dashboard</span>
                </span>
              </div>
            </div>
          )}

          <nav style={styles.nav}>
            {navItems.map((item) => {
              const isActive = currentPage === item.key;
              const Icon = item.icon;

              return (
                <button
                  key={item.key}
                  style={getNavButtonStyle(item.key, isActive)}
                  {...getPressHandlers(item.key)}
                  onClick={() => handlePageChange(item.key)}
                >
                  <span style={styles.navItemContent}>
                    <span style={styles.navText}>{item.label}</span>

                    <span style={isActive ? styles.iconWrapActive : styles.iconWrap}>
                      <Icon size={18} strokeWidth={2.2} />
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          {typeof onLogout === 'function' && (
            <div style={styles.sidebarFooter}>
              <button
                type="button"
                onClick={onLogout}
                style={{
                  ...styles.logoutButton,
                  ...(hoveredButton === 'logout' ? styles.logoutButtonHover : {}),
                  ...(pressedButton === 'logout' ? styles.logoutButtonPressed : {}),
                }}
                {...getPressHandlers('logout')}
              >
                <span
                  style={{
                    ...styles.logoutIconWrap,
                    ...(hoveredButton === 'logout' ? styles.logoutIconWrapHover : {}),
                  }}
                >
                  <LogOut size={17} strokeWidth={2.2} />
                </span>
                <span>تسجيل الخروج</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

const styles = {
  sidebarFooter: {
    marginTop: 'auto',
    paddingTop: '14px',
    borderTop: '1px solid rgba(255,230,210,0.12)',
  },
  logoutButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '12px 14px',
    borderRadius: '16px',
    border: '1px solid rgba(200, 120, 125, 0.28)',
    background:
      'linear-gradient(145deg, rgba(120, 48, 52, 0.22) 0%, rgba(90, 36, 40, 0.18) 100%)',
    color: 'rgba(248, 205, 205, 0.94)',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(24, 8, 8, 0.18), inset 0 1px 0 rgba(255, 200, 200, 0.06)',
    transition:
      'transform 0.2s ease, box-shadow 0.22s ease, background 0.22s ease, border-color 0.22s ease, color 0.22s ease',
  },
  logoutButtonHover: {
    background:
      'linear-gradient(145deg, rgba(145, 58, 62, 0.32) 0%, rgba(105, 42, 46, 0.26) 100%)',
    border: '1px solid rgba(215, 130, 135, 0.45)',
    boxShadow: '0 6px 20px rgba(32, 10, 12, 0.28), inset 0 1px 0 rgba(255, 210, 210, 0.1)',
    color: 'rgba(255, 224, 224, 0.98)',
  },
  logoutButtonPressed: {
    transform: 'translateY(1px)',
    boxShadow: '0 2px 10px rgba(24, 8, 8, 0.22), inset 0 1px 0 rgba(255, 200, 200, 0.05)',
  },
  logoutIconWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(232, 160, 162, 0.95)',
    transition: 'color 0.22s ease',
  },
  logoutIconWrapHover: {
    color: 'rgba(255, 190, 190, 0.98)',
  },
  sidebar: {
    width: '285px',
    background:
      'linear-gradient(180deg, #2f241e 0%, #241a15 48%, #1a1411 100%)',
    color: 'rgba(245,238,230,0.95)',
    padding: '22px 18px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    position: 'sticky',
    top: 0,
    height: '100vh',
    alignSelf: 'flex-start',
    borderLeft: '1px solid rgba(200,150,110,0.15)',
    boxShadow: '8px 0 36px rgba(24, 16, 12, 0.35)',
    boxSizing: 'border-box',
    zIndex: 50,
  },

  sidebarMobile: {
    position: 'fixed',
    top: '90px',
    right: '16px',
    width: 'calc(100% - 32px)',
    maxWidth: '360px',
    height: 'auto',
    maxHeight: 'calc(100vh - 108px)',
    borderRadius: '26px',
    padding: '18px',
    overflowY: 'auto',
    border: '1px solid rgba(200,150,110,0.2)',
    boxShadow: '0 24px 52px rgba(12, 8, 6, 0.45)',
    zIndex: 78,
  },

  sidebarMobileClosed: {
    opacity: 0,
    transform: 'translateX(16px)',
    pointerEvents: 'none',
    visibility: 'hidden',
    transition:
      'opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0.32s',
  },

  sidebarMobileOpen: {
    opacity: 1,
    transform: 'translateX(0)',
    pointerEvents: 'auto',
    visibility: 'visible',
    transition:
      'opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1), transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s',
  },

  mobileMenuBackdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(14, 11, 9, 0.5)',
    zIndex: 70,
    transition: 'opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
    backdropFilter: 'blur(3px)',
  },

  sidebarTop: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    flex: 1,
    minHeight: 0,
  },

  logoBox: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '28px',
    padding: '18px 16px',
    background:
      'linear-gradient(145deg, rgba(48,36,30,0.98) 0%, rgba(38,28,22,0.98) 45%, rgba(32,24,20,0.99) 100%)',
    boxShadow: '0 18px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,220,190,0.08)',
    border: '1px solid rgba(212,162,120,0.2)',
  },

  logoGlowPrimary: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    borderRadius: '999px',
    background: 'rgba(200, 120, 70, 0.22)',
    top: '-38px',
    left: '-36px',
    filter: 'blur(10px)',
    pointerEvents: 'none',
  },

  logoGlowSecondary: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    borderRadius: '999px',
    background: 'rgba(255, 200, 160, 0.08)',
    bottom: '-44px',
    right: '-30px',
    filter: 'blur(10px)',
    pointerEvents: 'none',
  },

  logoTopRow: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    zIndex: 1,
  },

  logoIconWrap: {
    width: '48px',
    height: '48px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #fff5eb 0%, #e8c4a8 55%, #c99062 100%)',
    color: '#3d2818',
    boxShadow: '0 10px 22px rgba(0,0,0,0.25)',
    flexShrink: 0,
  },

  logoTextWrap: {
    minWidth: 0,
  },

  logoDivider: {
    position: 'relative',
    zIndex: 1,
    height: '1px',
    width: '100%',
    margin: '14px 0 12px',
    background:
      'linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.20), rgba(255,255,255,0.04))',
  },

  logoBottomRow: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    justifyContent: 'flex-start',
  },

  logoBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.10)',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: 'bold',
    border: '1px solid rgba(255,255,255,0.10)',
    backdropFilter: 'blur(4px)',
  },

  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flex: 1,
  },

  navItem: {
    width: '100%',
    border: 'none',
    borderRadius: '18px',
    padding: '14px 16px',
    cursor: 'pointer',
    textAlign: 'right',
    transition: 'all 0.18s ease',
    fontSize: '15px',
    fontWeight: 600,
    boxSizing: 'border-box',
  },

  navItemActive: {},

  navItemContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },

  navText: {
    fontSize: '15px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },

  iconWrap: {
    width: '38px',
    height: '38px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255,200,160,0.08)',
    color: 'rgba(232,200,168,0.95)',
    border: '1px solid rgba(255,200,160,0.12)',
    flexShrink: 0,
  },

  iconWrapActive: {
    width: '38px',
    height: '38px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255,255,255,0.14)',
    color: '#fffbf7',
    border: '1px solid rgba(255,230,210,0.28)',
    flexShrink: 0,
  },

  mobileTopBar: {
    position: 'sticky',
    top: 0,
    zIndex: 80,
    width: '100%',
    background: `
      linear-gradient(
        165deg,
        rgba(255, 253, 248, 0.52) 0%,
        rgba(250, 242, 230, 0.42) 38%,
        rgba(245, 232, 214, 0.38) 100%
      )
    `,
    backdropFilter: 'blur(26px) saturate(175%)',
    WebkitBackdropFilter: 'blur(26px) saturate(175%)',
    borderBottom: '1px solid rgba(150, 118, 88, 0.26)',
    boxShadow: `
      0 1px 0 rgba(255, 255, 255, 0.72) inset,
      0 -1px 0 rgba(120, 88, 58, 0.06) inset,
      0 16px 48px rgba(38, 26, 18, 0.11),
      0 6px 18px rgba(62, 44, 28, 0.07)
    `,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px 14px',
    boxSizing: 'border-box',
    minHeight: '82px',
  },

  mobileMenuButton: {
    width: '44px',
    height: '44px',
    borderRadius: '14px',
    border: '1px solid rgba(74, 52, 40, 0.12)',
    background: 'linear-gradient(180deg, #ffffff 0%, #faf6f3 100%)',
    color: '#5c4030',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(44, 34, 28, 0.08)',
    flexShrink: 0,
  },

  mobileTitleWrap: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    textAlign: 'center',
    width: 'max-content',
    maxWidth: 'min(calc(100vw - 112px), 272px)',
    paddingInline: '4px',
    boxSizing: 'border-box',
  },

  mobileBrandRow: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '9px',
    flexWrap: 'wrap',
    rowGap: '4px',
  },

  crownIconWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 0,
    color: '#a97428',
    flexShrink: 0,
  },

  theBarberLabel: {
    fontSize: '17px',
    fontWeight: 500,
    color: '#12100e',
    letterSpacing: '0.01em',
    opacity: 0.9,
  },

  barberNameGoldMarquee: {
    display: 'inline-block',
    maxWidth: 'min(42vw, 148px)',
    verticalAlign: 'baseline',
  },
  barberNameMarqueeTrack: {
    maxWidth: '100%',
  },
  barberNameGoldInner: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#c9a227',
    background: 'linear-gradient(185deg, #fff9e6 0%, #f0d060 38%, #c99412 72%, #8a6508 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },

  desktopBrandRow: {
    display: 'flex',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '2px 6px',
  },

  theBarberLabelDesktop: {
    fontSize: '15px',
    fontWeight: 600,
    color: 'rgba(255, 248, 242, 0.94)',
    letterSpacing: '0.04em',
  },

  barberNameGoldDesktop: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#f0d78c',
    background: 'linear-gradient(180deg, #fff8e1 0%, #e8c066 42%, #b8860b 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    maxWidth: '170px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },

  profileArea: {
    position: 'relative',
    flexShrink: 0,
  },

  mobileAvatarRoyalFrame: {
    padding: '3px',
    borderRadius: '999px',
    background:
      'linear-gradient(145deg, rgba(212, 175, 55, 0.95) 0%, rgba(120, 85, 40, 0.92) 38%, rgba(245, 230, 200, 0.95) 72%, rgba(160, 110, 45, 0.88) 100%)',
    boxShadow:
      '0 0 0 1px rgba(255, 248, 235, 0.55) inset, 0 10px 26px rgba(62, 44, 28, 0.22), 0 4px 12px rgba(120, 90, 55, 0.18)',
  },
  mobileProfileButton: {
    width: '44px',
    height: '44px',
    borderRadius: '999px',
    border: '1px solid rgba(60, 42, 28, 0.35)',
    background: 'linear-gradient(145deg, #fff9f4 0%, #efe4d8 100%)',
    color: '#5c4030',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65)',
    overflow: 'hidden',
    padding: 0,
  },

  profileAvatarImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  profileButtonWrap: {
  position: 'relative',
  display: 'inline-flex',
},

  activeStatusDotFramed: {
    position: 'absolute',
    bottom: '-2px',
    left: '-2px',
    width: '13px',
    height: '13px',
    borderRadius: '999px',
    background: 'radial-gradient(circle at 32% 30%, #d1fae5, #22c55e 48%, #15803d)',
    border: '2px solid rgba(255, 252, 248, 0.95)',
    boxShadow:
      '0 0 0 1px rgba(180, 140, 90, 0.35), 0 0 12px rgba(52, 211, 153, 0.5), 0 4px 12px rgba(34, 197, 94, 0.38)',
  },
};

export default Sidebar;