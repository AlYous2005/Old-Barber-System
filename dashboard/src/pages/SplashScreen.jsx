import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Scissors, ChevronRight, ArrowRight, Check , Download, X } from 'lucide-react';
import splashHero from '../assets/splash-hero.jpg';


const COMPLETE_THRESHOLD = 0.88;
const SUCCESS_HOLD_MS = 720;

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

const getIsRunningStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true);

const hasSeenStandaloneInstallSuccess = () =>
  typeof window !== 'undefined' &&
  window.localStorage.getItem('barber_standalone_install_success_seen') === '1';

const getInstallGuide = () => {
  if (typeof navigator === 'undefined') return 'desktop';

  const ua = navigator.userAgent.toLowerCase();

  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/android/.test(ua)) return 'android';

  return 'desktop';
};    

/**
 * Intro splash before login — barbershop hero + iPhone-style swipe to continue.
 */
export default function SplashScreen({ onContinue }) {
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, pointerId: null });
  const offsetRef = useRef(0);
  const finishedRef = useRef(false);
  const [offsetPx, setOffsetPx] = useState(0);
  const [maxOffsetPx, setMaxOffsetPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [spring, setSpring] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installState, setInstallState] = useState(() =>
  getIsRunningStandalone() ? 'installed' : 'idle'
);

const [installMessage, setInstallMessage] = useState(() =>
  getIsRunningStandalone()
    ? 'Installed successfully. You can now open it like a real app.'
    : 'Install the app for quicker access, a smoother launch, and future notifications.'
);

const [installDismissed, setInstallDismissed] = useState(() => {
  if (typeof window === 'undefined') return false;

  if (getIsRunningStandalone()) {
    return hasSeenStandaloneInstallSuccess();
  }

  return window.localStorage.getItem('barber_install_dismissed') === '1';
});

const [showCompactInstalledBadge, setShowCompactInstalledBadge] = useState(false);

const [isInstallBoxLeaving, setIsInstallBoxLeaving] = useState(false);


  
  const setOffsetClamped = useCallback((v, max) => {
    const x = clamp(v, 0, max);
    offsetRef.current = x;
    setOffsetPx(x);
  }, []);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const knob = 56;
    const pad = 6;
    const w = el.clientWidth;
    const max = Math.max(0, w - knob - pad * 2);
    setMaxOffsetPx(max);
    setOffsetClamped(offsetRef.current, max);
  }, [setOffsetClamped]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [measure]);


  useEffect(() => {
  if (!getIsRunningStandalone()) return;
  if (hasSeenStandaloneInstallSuccess()) return;

  window.localStorage.setItem('barber_standalone_install_success_seen', '1');
}, []);


  const progress = maxOffsetPx > 0 ? offsetPx / maxOffsetPx : 0;
  
  

  const finishSwipe = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setCompleted(true);
    setOffsetClamped(maxOffsetPx, maxOffsetPx);
    setSpring(true);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([12, 45, 16]);
    }
    window.setTimeout(() => {
      onContinue?.();
    }, SUCCESS_HOLD_MS);
  }, [maxOffsetPx, onContinue, setOffsetClamped]);

  const endDrag = useCallback(() => {
    setDragging(false);
    dragRef.current.active = false;
    dragRef.current.pointerId = null;
    setSpring(true);

    if (finishedRef.current) return;

    const o = offsetRef.current;
    const max = maxOffsetPx;
    if (max > 0 && o >= max * COMPLETE_THRESHOLD) {
      finishSwipe();
    } else {
      setOffsetClamped(0, max);
    }
  }, [finishSwipe, maxOffsetPx, setOffsetClamped]);

  useEffect(() => {
    const onUp = () => {
      if (dragRef.current.active) endDrag();
    };
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [endDrag]);

useEffect(() => {
  if (installState !== 'installed') return;

  const leaveTimer = window.setTimeout(() => {
    setIsInstallBoxLeaving(true);
  }, 1800);

  const compactTimer = window.setTimeout(() => {
    if (getIsRunningStandalone()) {
      setInstallDismissed(true);
      setIsInstallBoxLeaving(false);
    } else {
      setShowCompactInstalledBadge(true);
      setIsInstallBoxLeaving(false);
    }
  }, 2240);

  return () => {
    window.clearTimeout(leaveTimer);
    window.clearTimeout(compactTimer);
  };
}, [installState]);

useEffect(() => {
  if (getIsRunningStandalone()) return;


  const handleBeforeInstallPrompt = (e) => {
    e.preventDefault();
    setDeferredPrompt(e);
    setInstallState('ready');
    setInstallMessage('Ready to install. Tap below to add it to your device.');
  };

  const handleAppInstalled = () => {
  setDeferredPrompt(null);
  setInstallDismissed(false);
  setInstallState('installed');
  setInstallMessage('App installed successfully.');

  if (typeof window !== 'undefined') {
    window.localStorage.removeItem('barber_install_dismissed');
  }
};

  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  window.addEventListener('appinstalled', handleAppInstalled);

  const fallbackTimer = window.setTimeout(() => {
    setInstallState((current) => (current === 'idle' ? 'fallback' : current));
    setInstallMessage((current) =>
      current ||
      'Use your browser menu or address bar install option to add the app.'
    );
  }, 1800);

  return () => {
    window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.removeEventListener('appinstalled', handleAppInstalled);
    window.clearTimeout(fallbackTimer);
  };
}, []);

  const onPointerDownKnob = (e) => {
    if (finishedRef.current) return;
    e.preventDefault();
    setSpring(false);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
      pointerId: e.pointerId,
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMoveKnob = (e) => {
    if (!dragRef.current.active || finishedRef.current) return;
    const { startX, startOffset } = dragRef.current;
    const next = clamp(startOffset + (e.clientX - startX), 0, maxOffsetPx);
    setOffsetClamped(next, maxOffsetPx);
  };

  const onPointerUpKnob = (e) => {
    if (!dragRef.current.active) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    endDrag();
  };

  const knobIcon =
    completed || progress >= 0.92 ? (
      <Check size={24} strokeWidth={2.8} aria-hidden />
    ) : progress >= 0.45 ? (
      <ArrowRight size={22} strokeWidth={2.6} aria-hidden />
    ) : (
      <Scissors size={20} strokeWidth={2.4} aria-hidden />
    );

  const ringDeg = progress * 360;

  const installButtonLabel =
  installState === 'installing'
    ? 'Installing App...'
    : installState === 'installed'
    ? 'Installed'
    : 'Install App';

const installGuide = getInstallGuide();

const resolvedInstallMessage =
  installState === 'fallback'
    ? installGuide === 'ios'
      ? 'On iPhone, open Safari, tap Share, then choose Add to Home Screen.'
      : installGuide === 'android'
      ? 'On Android, open the browser menu and choose Install app or Add to Home screen.'
      : 'Use the install icon in the address bar, or open the browser menu and choose Install app.'
    : installMessage;

const installTitle =
  installState === 'installed'
    ? 'Installed and ready'
    : 'Install for a smoother experience';


const shouldHideInstallUiCompletely =
  getIsRunningStandalone() && hasSeenStandaloneInstallSuccess();

const shouldShowMiniInstalledBadge =
  !shouldHideInstallUiCompletely &&
  !getIsRunningStandalone() &&
  installState === 'installed' &&
  showCompactInstalledBadge;

const shouldShowInstallRecoveryChip =
  !shouldHideInstallUiCompletely &&
  !getIsRunningStandalone() &&
  installDismissed &&
  installState !== 'installed';

const shouldShowInstallBox =
  !shouldHideInstallUiCompletely &&
  ((installState === 'installed' && !showCompactInstalledBadge) || !installDismissed);

const hasInstallUiVisible =
  shouldShowInstallBox || shouldShowMiniInstalledBadge || shouldShowInstallRecoveryChip;
  
const handleInstall = async () => {
  if (installState === 'installed' || installState === 'installing') return;

  if (deferredPrompt) {
    try {
      setInstallState('installing');
      setInstallMessage('Waiting for your confirmation...');

      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;

      if (choiceResult.outcome === 'accepted') {
        setInstallMessage('Installing...');
      } else {
        setInstallState('fallback');
        setInstallMessage(
          'Install was canceled. You can try again from the browser install option.'
        );
      }

      setDeferredPrompt(null);
      return;
    } catch {
      setInstallState('fallback');
      setInstallMessage(
        'Direct install is unavailable right now. Use the browser install option.'
      );
      return;
    }
  }

  setInstallState('fallback');
  setInstallMessage(
    'Use the install icon in the address bar, or open the browser menu and choose Install app.'
  );
};

const handleDismissInstall = () => {
  setIsInstallBoxLeaving(true);

  window.setTimeout(() => {
    setInstallDismissed(true);
    setIsInstallBoxLeaving(false);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('barber_install_dismissed', '1');
    }
  }, 260);
};

const handleRestoreInstallBox = () => {
  setInstallDismissed(false);
  setIsInstallBoxLeaving(false);

  if (typeof window !== 'undefined') {
    window.localStorage.removeItem('barber_install_dismissed');
  }

  if (deferredPrompt) {
    setInstallState('ready');
    setInstallMessage('Ready to install. Tap below to add it to your device.');
  } else if (installState === 'fallback') {
    setInstallMessage(
      'Use the install icon in the address bar, or open the browser menu and choose Install app.'
    );
  } else {
    setInstallState('idle');
    setInstallMessage(
      'Install the app for quicker access, a smoother launch, and future notifications.'
    );
  }
};

  return (
    <div className="splash-screen" dir="ltr">
      <div
        className="splash-screen__bg"
        style={{ backgroundImage: `url(${splashHero})` }}
        aria-hidden
      />
      <div className="splash-screen__veil" aria-hidden />
      <div className="splash-screen__inner">
        <div
          className={`splash-screen__copy ${
            hasInstallUiVisible
              ? 'splash-screen__copy--install-visible'
              : 'splash-screen__copy--install-hidden'
          }`}
        >
          <h1 className="splash-screen__title">Discover the beauty in you today.</h1>
          <p className="splash-screen__sub">
            Discover the beauty within you and shine with confidence, elegance, and a style
            that&apos;s uniquely yours.
          </p>
        </div>
                    
                            {shouldShowInstallBox && (
              <div
             className={`splash-screen__install-box splash-screen__install-box--${installState} ${
              isInstallBoxLeaving ? 'splash-screen__install-box--leaving' : ''
              }`}
               >    
           {installState !== 'installed' && (
      <button
     type="button"
     className="splash-screen__install-close"
     onClick={(e) => {
     e.stopPropagation();
    handleDismissInstall();
     }}
     aria-label="Dismiss install prompt"
    title="Dismiss install card"
         >
        <X size={16} strokeWidth={2.4} aria-hidden />
      </button>
    )}

    <div className="splash-screen__install-head">
      <div className="splash-screen__install-icon" aria-hidden>
        {installState === 'installed' ? (
          <Check size={18} strokeWidth={2.6} />
        ) : (
          <Download size={18} strokeWidth={2.4} />
        )}
      </div>

      <div className="splash-screen__install-copy">
       <span className="splash-screen__install-kicker">Better experience</span>
        <strong className="splash-screen__install-title">{installTitle}</strong>
      </div>
    </div>

    {installState === 'installed' ? (
      <div className="splash-screen__install-badge">
        <Check size={16} strokeWidth={2.8} aria-hidden />
        <span>Installed</span>
      </div>
    ) : (
      <div className="splash-screen__install-actions">
        <button
          type="button"
          className={`splash-screen__get-app-btn splash-screen__get-app-btn--${installState}`}
          onClick={handleInstall}
          disabled={installState === 'installing'}
        >
          {installButtonLabel}
        </button>

        <button
          type="button"
          className="splash-screen__install-ghost"
          onClick={handleDismissInstall}
        >
          Maybe later
        </button>
      </div>
    )}

    <p className={`splash-screen__install-note splash-screen__install-note--${installState}`}>
      {resolvedInstallMessage}
    </p>
  </div>
)}
             
             {shouldShowMiniInstalledBadge && (
              <div className="splash-screen__install-mini-badge">
             <Check size={15} strokeWidth={2.8} aria-hidden />
              <span>Installed</span>
              </div>
           )}
             
             {shouldShowInstallRecoveryChip && (
                    <button
                    type="button"
                    className="splash-screen__install-recovery-chip"
                    onClick={handleRestoreInstallBox}
                    title="Show install options again"
                     >
                  <Download size={14} strokeWidth={2.5} aria-hidden />
                  <span>Install app</span>
                 </button>
                   )}

        <div
          className={`splash-screen__swipe-panel ${
            completed ? 'splash-screen__swipe-panel--done' : ''
          } ${hasInstallUiVisible ? 'splash-screen__swipe-panel--install-visible' : 'splash-screen__swipe-panel--install-hidden'}`}
        >
          {!completed && (
            <p className="splash-screen__swipe-hint" aria-hidden>
              <span>Swipe to get started</span>
              <span className="splash-screen__swipe-hint-arrows">
                <ChevronRight size={14} strokeWidth={2.5} />
                <ChevronRight size={14} strokeWidth={2.5} />
                <ChevronRight size={14} strokeWidth={2.5} />
              </span>
            </p>
          )}

          <div
            className={`splash-screen__swipe-gold-wrap${completed ? ' splash-screen__swipe-gold-wrap--done' : ''}${dragging ? ' splash-screen__swipe-gold-wrap--drag' : ''}`}
          >
          <div
            ref={trackRef}
            className={`splash-screen__track ${dragging ? 'splash-screen__track--active' : ''} ${completed ? 'splash-screen__track--complete' : ''}`}
          >
            <div
              className="splash-screen__track-fill"
              style={{
                transform: `scaleX(${maxOffsetPx > 0 ? progress : 0})`,
                transformOrigin: 'left center',
                transition: spring ? 'transform 0.45s cubic-bezier(0.34, 1.35, 0.64, 1)' : 'none',
              }}
            />
            <div
              className="splash-screen__track-label"
              style={{
                opacity: completed ? 1 : Math.max(0.2, 1 - progress * 1.35),
                transition: spring ? 'opacity 0.35s ease' : 'none',
              }}
            >
              {completed ? (
                <span className="splash-screen__success">
                  <Check size={18} strokeWidth={2.8} className="splash-screen__success-icon" aria-hidden />
                  You&apos;re all set!
                </span>
              ) : (
                <span className="splash-screen__track-hint">Slide to unlock</span>
              )}
            </div>

            <button
              type="button"
              className={`splash-screen__knob ${completed ? 'splash-screen__knob--complete' : ''} ${dragging ? 'splash-screen__knob--drag' : ''}`}
              style={{
                transform: `translateX(${offsetPx}px)`,
                transition: spring
                  ? 'transform 0.45s cubic-bezier(0.34, 1.35, 0.64, 1), box-shadow 0.35s ease, background 0.35s ease'
                  : 'none',
              }}
              onPointerDown={onPointerDownKnob}
              onPointerMove={onPointerMoveKnob}
              onPointerUp={onPointerUpKnob}
              onPointerCancel={onPointerUpKnob}
              disabled={completed}
              aria-label={completed ? 'Opening sign in' : 'Swipe right to get started'}
            >
              <span
                className="splash-screen__knob-progress"
                style={{
                  background: `conic-gradient(from -90deg, #f56b1f ${ringDeg}deg, rgba(255, 255, 255, 0.14) 0deg)`,
                  opacity: completed ? 0 : 0.85 + progress * 0.15,
                }}
                aria-hidden
              />
              <span className="splash-screen__knob-inner">{knobIcon}</span>
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
