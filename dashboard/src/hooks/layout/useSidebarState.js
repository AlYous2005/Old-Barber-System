import { useEffect, useLayoutEffect, useState } from 'react';
import styles from '../../styles/sidebarStyles';

function useSidebarState({ onChangePage }) {
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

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

  return {
    pressedButton,
    hoveredButton,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isMobile,
    getPressHandlers,
    getNavButtonStyle,
    handlePageChange,
  };
}

export default useSidebarState;