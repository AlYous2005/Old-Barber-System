import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Scissors, Sparkles } from 'lucide-react';
import loginBg from '../assets/login-barber-bg.jpg';

const TARGET_PROGRESS = 92;
const PROGRESS_MS = 5000;
const MIN_PROGRESS_VISIBLE = 4;

const STATUS_MESSAGES = [
  'جارٍ تحميل المواعيد...',
  'جارٍ تجهيز الخدمات...',
  'جارٍ مزامنة ساعات العمل...',
  'جارٍ تطبيق الإعدادات...',
];

const STATUS_INTERVAL_MS = 600;

function AuthTransitionPage({ barberName = '' }) {
  const [progress, setProgress] = useState(MIN_PROGRESS_VISIBLE);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const rafRef = useRef(null);

  useLayoutEffect(() => {
    const id = 'auth-transition-premium-styles';
    if (document.getElementById(id)) return undefined;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `
      @keyframes authTransShellIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes authTransBgZoom {
        from { opacity: 0; transform: scale(1.05); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes authTransOverlayIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes authTransContentIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes authRingSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes authMidRingPulse {
        0%, 100% {
          transform: scale(1);
          border-color: rgba(255,160,100,0.22);
          box-shadow: 0 0 0 0 rgba(232,93,42,0);
        }
        50% {
          transform: scale(1.06);
          border-color: rgba(255,190,140,0.38);
          box-shadow: 0 0 18px rgba(232,93,42,0.18);
        }
      }
      @keyframes authOrbBreath {
        0%, 100% {
          transform: scale(1);
          box-shadow:
            0 12px 32px rgba(0,0,0,0.42),
            inset 0 1px 0 rgba(255,255,255,0.06),
            0 0 0 0 rgba(255,160,100,0);
        }
        50% {
          transform: scale(1.08);
          box-shadow:
            0 16px 40px rgba(0,0,0,0.48),
            inset 0 1px 0 rgba(255,255,255,0.1),
            0 0 32px rgba(232,93,42,0.32);
        }
      }
      @keyframes authLoaderGlow {
        0%, 100% { opacity: 0.35; transform: scale(1); }
        50% { opacity: 0.55; transform: scale(1.04); }
      }
      @keyframes authStatusFade {
        from { opacity: 0.35; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes authFloatA {
        0%, 100% { transform: translate(0, 0) rotate(-8deg); }
        50% { transform: translate(8px, -12px) rotate(4deg); }
      }
      @keyframes authFloatB {
        0%, 100% { transform: translate(0, 0) rotate(6deg); }
        50% { transform: translate(-10px, 10px) rotate(-4deg); }
      }
      @keyframes authShimmerBar {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(220%); }
      }
      @keyframes authShimmerBarSlow {
        0% { transform: translateX(-80%); opacity: 0.4; }
        50% { opacity: 0.85; }
        100% { transform: translateX(180%); opacity: 0.4; }
      }
      .auth-trans-shell {
        animation: authTransShellIn 0.65s ease both;
      }
      .auth-trans-bg-img {
        animation: authTransBgZoom 1.1s cubic-bezier(0.33, 1, 0.32, 1) both;
      }
      .auth-trans-ov1 { animation: authTransOverlayIn 0.85s ease 0.08s both; }
      .auth-trans-ov2 { animation: authTransOverlayIn 0.95s ease 0.14s both; }
      .auth-trans-ov3 { animation: authTransDepthIn 0.75s ease 0.06s both; }
      @keyframes authTransDepthIn {
        from { opacity: 0; }
        to { opacity: 0.85; }
      }
      .auth-trans-panel {
        animation: authTransContentIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
      }
      .auth-trans-ring-a {
        animation: authRingSpin 9s linear infinite;
      }
      .auth-trans-ring-b {
        animation: authMidRingPulse 2.4s ease-in-out infinite;
      }
      .auth-trans-ring-c {
        animation: authOrbBreath 2.2s ease-in-out infinite;
      }
      .auth-loader-glow {
        animation: authLoaderGlow 3s ease-in-out infinite;
      }
      .auth-status-line {
        animation: authStatusFade 0.45s ease both;
      }
      .auth-float-a {
        animation: authFloatA 9s ease-in-out infinite;
      }
      .auth-float-b {
        animation: authFloatB 11s ease-in-out infinite 1.5s;
      }
      .auth-progress-shimmer {
        animation: authShimmerBar 1.35s linear infinite;
      }
      .auth-progress-shimmer-2 {
        animation: authShimmerBarSlow 2.1s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .auth-trans-shell,
        .auth-trans-bg-img,
        .auth-trans-ov1,
        .auth-trans-ov2,
        .auth-trans-ov3,
        .auth-trans-panel,
        .auth-trans-ring-a,
        .auth-trans-ring-b,
        .auth-trans-ring-c,
        .auth-loader-glow,
        .auth-status-line,
        .auth-float-a,
        .auth-float-b,
        .auth-progress-shimmer,
        .auth-progress-shimmer-2 {
          animation: none !important;
        }
        .auth-trans-bg-img { opacity: 1; transform: none; }
        .auth-trans-panel { opacity: 1; transform: none; }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(TARGET_PROGRESS);
      return undefined;
    }
    const start = performance.now();
    const easeOutCubic = (t) => 1 - (1 - t) ** 3;
    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / PROGRESS_MS);
      const raw = easeOutCubic(t) * TARGET_PROGRESS;
      setProgress(Math.max(MIN_PROGRESS_VISIBLE, raw));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      setStatusIndex((i) => (i + 1) % STATUS_MESSAGES.length);
    }, STATUS_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const rawName = barberName != null ? String(barberName).trim() : '';
  const safeBarberName = rawName.length > 0 ? rawName : '';

  return (
    <div className="auth-trans-shell" style={styles.page} dir="rtl">
      <div
        className="auth-trans-bg-img"
        style={{
          ...styles.bgImage,
          backgroundImage: `url(${loginBg})`,
        }}
        aria-hidden
      />
      <div className="auth-trans-ov1" style={styles.bgGradient} aria-hidden />
      <div className="auth-trans-ov2" style={styles.bgVignette} aria-hidden />
      <div className="auth-trans-ov3" style={styles.bgDepth} aria-hidden />

      <div style={styles.decorWrap} aria-hidden>
        <div className={reduceMotion ? '' : 'auth-float-a'} style={{ ...styles.decorIcon, ...styles.decorLeft }}>
          <Scissors size={28} strokeWidth={1.25} color="rgba(255,200,160,0.14)" />
        </div>
        <div className={reduceMotion ? '' : 'auth-float-b'} style={{ ...styles.decorIcon, ...styles.decorRight }}>
          <Sparkles size={26} strokeWidth={1.25} color="rgba(255,190,140,0.12)" />
        </div>
      </div>

      <div style={styles.content}>
        <div className="auth-trans-panel" style={styles.panel}>
          <h1 dir="ltr" className="login-brand-barb" style={styles.brandTitle} aria-label="Barb">
            <span style={styles.brandB}>B</span>
            <span style={styles.brandRest}>arb</span>
          </h1>

          <div style={styles.greetingWrap}>
            <p style={styles.greetingLine}>أهلاً بعودتك</p>
            {safeBarberName ? (
              <p style={styles.greetingName} dir="auto">
                {safeBarberName}
              </p>
            ) : null}
          </div>

          <h2 style={styles.mainHeading}>يتم الآن تجهيز لوحة التحكم الخاصة بك</h2>

          <p
            key={reduceMotion ? 'static' : statusIndex}
            className={reduceMotion ? '' : 'auth-status-line'}
            style={styles.statusLine}
            aria-live="polite"
          >
            {STATUS_MESSAGES[reduceMotion ? 0 : statusIndex]}
          </p>

          <div style={styles.loaderWrap}>
            <div style={styles.ringOuter} className={reduceMotion ? '' : 'auth-trans-ring-a'}>
              <div
                className={reduceMotion ? '' : 'auth-loader-glow'}
                style={styles.loaderGlowAura}
                aria-hidden
              />
              <div style={styles.ringMid} className={reduceMotion ? '' : 'auth-trans-ring-b'}>
                <div style={styles.ringInner} className={reduceMotion ? '' : 'auth-trans-ring-c'} />
              </div>
            </div>
          </div>

          <div style={styles.progressTrack} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <div
              style={{
                ...styles.progressFill,
                width: `${progress}%`,
              }}
            >
              {!reduceMotion && (
                <>
                  <div className="auth-progress-shimmer" style={styles.progressShimmer} />
                  <div className="auth-progress-shimmer-2" style={styles.progressShimmer2} />
                </>
              )}
            </div>
          </div>

          <p style={styles.footerHint}>لحظات قليلة ونبدأ</p>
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
    maxWidth: 'min(420px, 100%)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(10px, 2.5vw, 14px)',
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
  greetingWrap: {
    margin: 'clamp(4px, 1vw, 8px) 0 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(4px, 1.2vw, 8px)',
    width: '100%',
    maxWidth: 'min(100%, 360px)',
  },
  greetingLine: {
    margin: 0,
    fontSize: 'clamp(15px, 3.8vw, 18px)',
    fontWeight: 600,
    color: 'rgba(245,228,210,0.9)',
    lineHeight: 1.5,
    textAlign: 'center',
  },
  greetingName: {
    margin: 0,
    fontSize: 'clamp(17px, 4.2vw, 22px)',
    fontWeight: 800,
    color: 'rgba(255,244,232,0.98)',
    lineHeight: 1.35,
    textAlign: 'center',
    letterSpacing: '0.02em',
    textShadow: '0 2px 18px rgba(0,0,0,0.25)',
  },
  mainHeading: {
    margin: 'clamp(6px, 1.5vw, 10px) 0 0',
    fontSize: 'clamp(16px, 4vw, 19px)',
    fontWeight: 800,
    color: 'rgba(255,248,240,0.96)',
    lineHeight: 1.55,
    maxWidth: '34ch',
  },
  statusLine: {
    margin: 0,
    fontSize: 'clamp(13px, 3.4vw, 15px)',
    fontWeight: 600,
    color: 'rgba(220,205,188,0.88)',
    lineHeight: 1.6,
    maxWidth: 'min(38ch, 92vw)',
    minHeight: '1.65em',
    letterSpacing: '0.01em',
  },
  loaderWrap: {
    marginTop: 'clamp(12px, 3vw, 20px)',
    marginBottom: 'clamp(4px, 1vw, 8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  loaderGlowAura: {
    position: 'absolute',
    width: '128%',
    height: '128%',
    left: '-14%',
    top: '-14%',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 0,
    background:
      'radial-gradient(circle at 50% 50%, rgba(232,93,42,0.22) 0%, rgba(180,90,45,0.08) 45%, transparent 70%)',
    filter: 'blur(14px)',
  },
  ringOuter: {
    position: 'relative',
    zIndex: 1,
    width: 'clamp(88px, 22vw, 112px)',
    height: 'clamp(88px, 22vw, 112px)',
    borderRadius: '50%',
    border: '2px solid rgba(255,180,120,0.22)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringMid: {
    position: 'relative',
    zIndex: 1,
    width: '72%',
    height: '72%',
    borderRadius: '50%',
    border: '2px solid rgba(255,160,100,0.22)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    width: '58%',
    height: '58%',
    borderRadius: '50%',
    background:
      'radial-gradient(circle at 40% 35%, rgba(255,200,160,0.15) 0%, transparent 50%), linear-gradient(145deg, rgba(55,38,28,0.9) 0%, rgba(22,16,12,0.95) 100%)',
    boxShadow:
      '0 12px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
  },
  progressTrack: {
    width: '100%',
    maxWidth: 'min(320px, 92vw)',
    height: 'clamp(7px, 1.8vw, 9px)',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
    marginTop: 'clamp(8px, 2vw, 14px)',
    border: '1px solid rgba(255,220,200,0.12)',
  },
  progressFill: {
    height: '100%',
    borderRadius: '999px',
    background: 'linear-gradient(90deg, #b45309 0%, #e85d2a 45%, #f4a261 100%)',
    boxShadow: '0 0 20px rgba(232, 93, 42, 0.35)',
    position: 'relative',
    overflow: 'hidden',
  },
  progressShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '52%',
    height: '100%',
    background:
      'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 48%, transparent 100%)',
    opacity: 0.75,
  },
  progressShimmer2: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '38%',
    height: '100%',
    background:
      'linear-gradient(90deg, transparent, rgba(255,230,200,0.22), transparent)',
    mixBlendMode: 'screen',
    opacity: 0.55,
  },
  footerHint: {
    margin: 'clamp(10px, 2vw, 16px) 0 0',
    fontSize: 'clamp(11px, 2.8vw, 12.5px)',
    fontWeight: 600,
    color: 'rgba(180,165,150,0.55)',
    letterSpacing: '0.02em',
  },
};

export default AuthTransitionPage;
