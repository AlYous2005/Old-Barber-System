import { useEffect, useLayoutEffect, useState } from 'react';
import { Scissors, Sparkles } from 'lucide-react';
import loginBg from '../assets/login-barber-bg.jpg';

function LogoutTransitionPage() {
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useLayoutEffect(() => {
    const id = 'logout-transition-premium-styles';
    if (document.getElementById(id)) return undefined;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `
      @keyframes logoutTransShellIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes logoutTransBgZoom {
        from { opacity: 0; transform: scale(1.05); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes logoutTransOverlayIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes logoutTransDepthIn {
        from { opacity: 0; }
        to { opacity: 0.85; }
      }
      @keyframes logoutTransContentIn {
        from { opacity: 0; transform: translateY(18px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes logoutFloatA {
        0%, 100% { transform: translate(0, 0) rotate(-8deg); }
        50% { transform: translate(6px, -10px) rotate(4deg); }
      }
      @keyframes logoutFloatB {
        0%, 100% { transform: translate(0, 0) rotate(6deg); }
        50% { transform: translate(-8px, 8px) rotate(-4deg); }
      }
      @keyframes logoutOrbCalm {
        0%, 100% {
          transform: scale(1);
          box-shadow:
            0 8px 24px rgba(0,0,0,0.35),
            inset 0 1px 0 rgba(255,255,255,0.05),
            0 0 0 0 rgba(255,160,100,0);
        }
        50% {
          transform: scale(1.06);
          box-shadow:
            0 10px 28px rgba(0,0,0,0.4),
            inset 0 1px 0 rgba(255,255,255,0.08),
            0 0 24px rgba(232,93,42,0.22);
        }
      }
      @keyframes logoutLineIndeterminate {
        0% { transform: translateX(-35%); opacity: 0.45; }
        50% { opacity: 0.95; }
        100% { transform: translateX(35%); opacity: 0.45; }
      }
      @keyframes logoutLineTrackPulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 0.9; }
      }
      .logout-trans-shell {
        animation: logoutTransShellIn 0.7s ease both;
      }
      .logout-trans-bg-img {
        animation: logoutTransBgZoom 1s cubic-bezier(0.33, 1, 0.32, 1) both;
      }
      .logout-trans-ov1 { animation: logoutTransOverlayIn 0.85s ease 0.08s both; }
      .logout-trans-ov2 { animation: logoutTransOverlayIn 0.95s ease 0.14s both; }
      .logout-trans-ov3 { animation: logoutTransDepthIn 0.75s ease 0.06s both; }
      .logout-trans-panel {
        animation: logoutTransContentIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.18s both;
      }
      .logout-float-a {
        animation: logoutFloatA 10s ease-in-out infinite;
      }
      .logout-float-b {
        animation: logoutFloatB 12s ease-in-out infinite 1.2s;
      }
      .logout-trans-orb {
        animation: logoutOrbCalm 2.8s ease-in-out infinite;
      }
      .logout-trans-line-fill {
        animation: logoutLineIndeterminate 2.4s ease-in-out infinite;
      }
      .logout-trans-line-track {
        animation: logoutLineTrackPulse 3s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .logout-trans-shell,
        .logout-trans-bg-img,
        .logout-trans-ov1,
        .logout-trans-ov2,
        .logout-trans-ov3,
        .logout-trans-panel,
        .logout-float-a,
        .logout-float-b,
        .logout-trans-orb,
        .logout-trans-line-fill,
        .logout-trans-line-track {
          animation: none !important;
        }
        .logout-trans-bg-img { opacity: 1; transform: none; }
        .logout-trans-panel { opacity: 1; transform: none; }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="logout-trans-shell" style={styles.page} dir="rtl">
      <div
        className="logout-trans-bg-img"
        style={{
          ...styles.bgImage,
          backgroundImage: `url(${loginBg})`,
        }}
        aria-hidden
      />
      <div className="logout-trans-ov1" style={styles.bgGradient} aria-hidden />
      <div className="logout-trans-ov2" style={styles.bgVignette} aria-hidden />
      <div className="logout-trans-ov3" style={styles.bgDepth} aria-hidden />

      <div style={styles.decorWrap} aria-hidden>
        <div className={reduceMotion ? '' : 'logout-float-a'} style={{ ...styles.decorIcon, ...styles.decorLeft }}>
          <Scissors size={28} strokeWidth={1.25} color="rgba(255,200,160,0.14)" />
        </div>
        <div className={reduceMotion ? '' : 'logout-float-b'} style={{ ...styles.decorIcon, ...styles.decorRight }}>
          <Sparkles size={26} strokeWidth={1.25} color="rgba(255,190,140,0.12)" />
        </div>
      </div>

      <div style={styles.content}>
        <div className="logout-trans-panel" style={styles.panel}>
          <h1 dir="ltr" className="login-brand-barb" style={styles.brandTitle} aria-label="Barb">
            <span style={styles.brandB}>B</span>
            <span style={styles.brandRest}>arb</span>
          </h1>

          <h2 style={styles.headline}>تم تسجيل الخروج بنجاح</h2>

          <p style={styles.lineSecondary}>نأمل أن نراك قريبًا</p>

          <p style={styles.lineRedirect}>يتم الآن إعادتك إلى صفحة تسجيل الدخول</p>

          <div style={styles.cueWrap} aria-hidden>
            <div
              style={styles.orbOuter}
              className={reduceMotion ? '' : 'logout-trans-orb'}
            >
              <div style={styles.orbInner} />
            </div>

            <div
              style={styles.lineTrack}
              className={reduceMotion ? '' : 'logout-trans-line-track'}
            >
              <div
                style={styles.lineFill}
                className={reduceMotion ? '' : 'logout-trans-line-fill'}
              />
            </div>
          </div>

          <p style={styles.supporting}>شكرًا لاستخدام لوحة التحكم</p>

          <p style={styles.footerHint}>نتمنى لك يوم عمل موفق</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    minHeight: '100vh',
    width: '100%',
    overflow: 'hidden',
    fontFamily: '"Cairo", system-ui, sans-serif',
  },
  bgImage: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: '58% center',
    backgroundRepeat: 'no-repeat',
    zIndex: 0,
  },
  bgGradient: {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    pointerEvents: 'none',
    background: `
      linear-gradient(180deg, rgba(12,8,6,0.75) 0%, rgba(18,12,9,0.55) 45%, rgba(8,5,4,0.82) 100%),
      linear-gradient(125deg, rgba(40,22,14,0.5) 0%, transparent 55%),
      radial-gradient(ellipse 90% 60% at 50% 0%, rgba(180,100,55,0.12) 0%, transparent 55%)
    `,
  },
  bgVignette: {
    position: 'absolute',
    inset: 0,
    zIndex: 2,
    pointerEvents: 'none',
    background:
      'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 0%, rgba(5,3,2,0.55) 100%)',
  },
  bgDepth: {
    position: 'absolute',
    inset: 0,
    zIndex: 3,
    pointerEvents: 'none',
    backdropFilter: 'blur(0.5px)',
    WebkitBackdropFilter: 'blur(0.5px)',
  },
  decorWrap: {
    position: 'absolute',
    inset: 0,
    zIndex: 4,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  decorIcon: {
    position: 'absolute',
    opacity: 0.4,
  },
  decorLeft: {
    top: '14%',
    left: '8%',
  },
  decorRight: {
    bottom: '16%',
    right: '10%',
  },
  content: {
    position: 'relative',
    zIndex: 5,
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(16px, 4vw, 28px)',
    boxSizing: 'border-box',
    width: '100%',
  },
  panel: {
    width: '100%',
    maxWidth: 'min(440px, 100%)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(8px, 2vw, 12px)',
  },
  brandTitle: {
    margin: 0,
    fontSize: 'clamp(1.85rem, 5.5vw, 2.5rem)',
    fontWeight: 700,
    lineHeight: 1.05,
    letterSpacing: '0.05em',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: '0.02em',
  },
  brandB: {
    color: '#d4b896',
    fontWeight: 800,
    textShadow: '0 2px 24px rgba(212,184,150,0.4)',
  },
  brandRest: {
    color: '#ffffff',
    fontWeight: 600,
    textShadow: '0 2px 18px rgba(0,0,0,0.35)',
  },
  headline: {
    margin: 'clamp(10px, 2.5vw, 16px) 0 0',
    fontSize: 'clamp(17px, 4.2vw, 21px)',
    fontWeight: 800,
    color: 'rgba(255,248,240,0.98)',
    lineHeight: 1.5,
    maxWidth: '36ch',
    letterSpacing: '0.02em',
  },
  lineSecondary: {
    margin: 0,
    fontSize: 'clamp(14px, 3.6vw, 17px)',
    fontWeight: 600,
    color: 'rgba(235,220,205,0.9)',
    lineHeight: 1.55,
    maxWidth: '34ch',
  },
  lineRedirect: {
    margin: 0,
    fontSize: 'clamp(13px, 3.3vw, 15px)',
    fontWeight: 500,
    color: 'rgba(200,185,168,0.82)',
    lineHeight: 1.65,
    maxWidth: '38ch',
  },
  cueWrap: {
    marginTop: 'clamp(14px, 3.5vw, 22px)',
    marginBottom: 'clamp(4px, 1vw, 8px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(14px, 3vw, 20px)',
    width: '100%',
  },
  orbOuter: {
    width: 'clamp(52px, 14vw, 64px)',
    height: 'clamp(52px, 14vw, 64px)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,180,120,0.2)',
    background:
      'linear-gradient(155deg, rgba(45,32,24,0.55) 0%, rgba(18,12,9,0.75) 100%)',
    boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
  },
  orbInner: {
    width: '44%',
    height: '44%',
    borderRadius: '50%',
    background:
      'radial-gradient(circle at 40% 35%, rgba(255,200,160,0.35) 0%, transparent 55%), rgba(232,93,42,0.45)',
    boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.12)',
  },
  lineTrack: {
    width: '100%',
    maxWidth: 'min(280px, 88vw)',
    height: '3px',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.07)',
    overflow: 'hidden',
    border: '1px solid rgba(255,220,200,0.08)',
    position: 'relative',
  },
  lineFill: {
    position: 'absolute',
    left: '50%',
    top: 0,
    width: '42%',
    height: '100%',
    marginLeft: '-21%',
    borderRadius: '999px',
    background:
      'linear-gradient(90deg, transparent, rgba(244,162,97,0.5), rgba(255,255,255,0.35), rgba(244,162,97,0.45), transparent)',
    boxShadow: '0 0 12px rgba(232,93,42,0.25)',
  },
  supporting: {
    margin: 'clamp(6px, 1.5vw, 10px) 0 0',
    fontSize: 'clamp(12.5px, 3.1vw, 14px)',
    fontWeight: 600,
    color: 'rgba(185,170,155,0.72)',
    lineHeight: 1.6,
    maxWidth: '36ch',
  },
  footerHint: {
    margin: 'clamp(4px, 1vw, 8px) 0 0',
    fontSize: 'clamp(11px, 2.8vw, 12.5px)',
    fontWeight: 600,
    color: 'rgba(160,148,135,0.58)',
    letterSpacing: '0.02em',
  },
};

export default LogoutTransitionPage;
