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
import MarqueeText from '../homepage/MarqueeText';
import styles from '../../styles/sidebarStyles';
import useSidebarState from '../../hooks/layout/useSidebarState';

function Sidebar({
  currentPage,
  onChangePage,
  barberProfile,
  barberDisplayName = 'Barber',
  onOpenBarberProfile,
  onLogout,
}) {
 
    const {
    pressedButton,
    hoveredButton,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isMobile,
    getPressHandlers,
    getNavButtonStyle,
    handlePageChange,
  } = useSidebarState({
    onChangePage,
  });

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
    { key: 'closures', label: 'التوفر والإغلاقات', icon: Ban },
    { key: 'settings', label: 'اعدادات العمل', icon: Settings2 },
  ];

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



export default Sidebar;