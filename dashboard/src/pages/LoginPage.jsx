import { useState, useCallback, useLayoutEffect } from 'react';
import { Check, Eye, EyeOff, Lock, UserRound } from 'lucide-react';
import { loginBarber } from '../services/dashboardApi';
import {
  writeSession,
  getSavedUsernamePreference,
  persistSavedLoginPreference,
} from '../authSession';
import loginBg from '../assets/login-barber-bg.jpg';
import loginChair from '../assets/login-barber-chair.png';

function readInitialLoginPrefs() {
  const p = getSavedUsernamePreference();
  return { username: p.username, rememberMe: p.remember };
}

function LoginPage({ onLoginSuccess }) {
  const initialPrefs = readInitialLoginPrefs();
  const [username, setUsername] = useState(initialPrefs.username);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(initialPrefs.rememberMe);
  const [showPassword, setShowPassword] = useState(false);
  const [userFocused, setUserFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /** فوق الحقل كاملاً عند التركيز؛ يبقى أعلى عند وجود نص بعد blur لتفادي التداخل */
  const usernameHintAbove = userFocused || username.trim().length > 0;
  const passwordHintAbove = passFocused || password.length > 0;

  useLayoutEffect(() => {
    const id = 'login-page-keyframes';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = `
      /* خلفية الصفحة — نفس منطق Splash: تكبير خفيف + شفافية */
      @keyframes loginBgReveal {
        from {
          opacity: 0;
          transform: scale3d(1.12, 1.12, 1);
        }
        to {
          opacity: 1;
          transform: scale3d(1, 1, 1);
        }
      }
      @keyframes loginOverlayIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes loginDepthIn {
        from { opacity: 0; }
        to { opacity: 0.85; }
      }
      @keyframes loginCardIn {
        from {
          opacity: 0;
          transform: translate3d(0, 28px, 0) scale3d(0.98, 0.98, 1);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
        }
      }
      @keyframes loginChairPresence {
  0%, 100% {
    transform: translateY(0) rotate(-2deg) scale(1);
    filter:
      drop-shadow(0 0 6px rgba(59, 130, 246, 0.6)) /* توهج ناعم حول العنصر */
      brightness(1.2);
  }
  33% {
    transform: translateY(-3px) rotate(2.5deg) scale(1.06);
    filter:
      drop-shadow(0 0 8px rgba(59, 130, 246, 0.75)) /* توهج خفيف */
      brightness(1.15);
  }
  66% {
    transform: translateY(-2px) rotate(-1deg) scale(1.04);
    filter:
      drop-shadow(0 0 12px rgba(59, 130, 246, 0.85)) /* توهج ناعم أكثر */
      brightness(1.1);
  }
}
      .login-brand-barb {
        position: relative;
        z-index: 2;
        margin: 0;
        font-weight: 800;
        line-height: 1;
        letter-spacing: 0.03em;
        display: flex;
        align-items: baseline;
        justify-content: center;
        direction: ltr;
        unicode-bidi: isolate;
        flex-shrink: 1;
        min-width: 0;
        max-width: 100%;
        font-family: 'Poppins', sans-serif;
        /* يقرب النص من الكرسي — على الشاشات العريضة */
        margin-right: clamp(-5rem, -13vw, -1.25rem);
        font-size: clamp(3.75rem, 12vw, 6.45rem);
      }
      /* سطح المكتب والتابلت: توازن العلامة داخل البطاقة (لا يطغى الشعار على النموذج) */
      @media (min-width: 431px) {
        .login-brand-block-wrap {
          padding-top: clamp(4px, 1vw, 12px) !important;
        }
        .login-brand-row {
          gap: clamp(14px, 2.2vw, 26px) !important;
          margin-bottom: clamp(12px, 2vw, 18px) !important;
          padding-top: clamp(4px, 1vw, 10px) !important;
        }
        .login-brand-barb {
          font-size: clamp(2.65rem, 4.2vmin, 3.75rem) !important;
          margin-right: clamp(-1.25rem, -2.2vw, 0rem) !important;
          letter-spacing: 0.025em !important;
        }
        .login-chair-stage {
          margin-left: clamp(-1.5rem, -3vw, 0rem) !important;
        }
        .login-chair-animated {
          height: clamp(88px, 11vmin, 136px) !important;
          max-width: min(164px, 32vw) !important;
        }
      }
      @media (min-width: 900px) {
        .login-brand-barb {
          font-size: clamp(2.75rem, 3.6vmin, 3.65rem) !important;
        }
        .login-chair-animated {
          height: clamp(96px, 10vmin, 128px) !important;
          max-width: min(156px, 28vw) !important;
        }
      }
      .login-chair-stage {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 1;
        min-width: 0;
        position: relative;
        z-index: 1;
        contain: layout style paint;
        transform: translateZ(0);
        /* يعوض الفراغ داخل ملف الصورة ويقرّب الكرسي من Barb */
        margin-left: clamp(-5rem, -14vw, -1.5rem);
      }
      .login-chair-animated {
        display: block;
        width: auto;
        height: clamp(96px, 26vw, 190px);
        max-width: min(220px, 42vw);
        object-fit: contain;
        transform-origin: 50% 62%;
        animation: loginChairPresence 5.2s ease-in-out infinite;
        will-change: transform, filter;
      }
      .login-page-shell {
        opacity: 1;
      }
      .login-page-bg {
        animation: loginBgReveal 1.5s cubic-bezier(0.22, 0.88, 0.32, 1) forwards;
        will-change: opacity, transform;
      }
      .login-page-overlay-1 {
        animation: loginOverlayIn 0.95s ease 0.16s both;
      }
      .login-page-overlay-2 {
        animation: loginOverlayIn 1.05s ease 0.2s both;
      }
      .login-page-overlay-3 {
        animation: loginDepthIn 0.88s ease 0.1s both;
      }
      .login-page-card-enter {
        animation: loginCardIn 1.05s cubic-bezier(0.16, 1, 0.3, 1) 0.38s both;
        opacity: 0;
        transform: translate3d(0, 28px, 0) scale3d(0.98, 0.98, 1);
        backface-visibility: hidden;
      }
      @media (prefers-reduced-motion: reduce) {
        .login-page-bg,
        .login-page-overlay-1,
        .login-page-overlay-2,
        .login-page-overlay-3,
        .login-page-card-enter {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
        .login-chair-animated {
          animation: none !important;
          transform: none !important;
          filter: drop-shadow(0 2px 6px rgba(30, 70, 140, 0.35)) !important;
        }
        .login-field-block {
          transition: none !important;
        }
        .login-float-label,
        .login-float-input {
          transition: none !important;
        }
      }
      /* آيفون وشاشات ضيقة: مساحات أوضح، تقليل التداخل، خط وكرسي أنسب للعرض */
      @media (max-width: 430px) {
        .login-page-content {
          padding: max(14px, env(safe-area-inset-top, 14px)) max(18px, env(safe-area-inset-right, 18px))
            max(20px, env(safe-area-inset-bottom, 20px)) max(18px, env(safe-area-inset-left, 18px)) !important;
        }
        .login-page-card-enter {
          padding: 24px 20px 22px !important;
          width: min(100vw - 28px, 560px) !important;
          max-width: min(100vw - 28px, 560px) !important;
        }
        .login-brand-row {
          gap: 12px !important;
          margin-bottom: 14px !important;
        }
        .login-brand-barb {
          margin-right: clamp(-1rem, -3.5vw, 0rem) !important;
          font-size: clamp(2.45rem, 9.2vw, 3.55rem) !important;
          letter-spacing: 0.02em !important;
        }
        .login-chair-stage {
          margin-left: clamp(-1.25rem, -4vw, 0rem) !important;
        }
        .login-chair-animated {
          height: clamp(84px, 23vw, 118px) !important;
          max-width: min(168px, 40vw) !important;
        }
        .login-form-stack {
          gap: 18px !important;
        }
      }
      @media (max-width: 375px) {
        .login-page-card-enter {
          padding: 22px 16px 20px !important;
        }
        .login-brand-barb {
          font-size: clamp(2.2rem, 8.5vw, 3.2rem) !important;
        }
        .login-chair-animated {
          height: clamp(76px, 21vw, 108px) !important;
          max-width: min(152px, 38vw) !important;
        }
      }
      .login-field-block {
        overflow: visible;
        transition: padding-top 0.5s cubic-bezier(0.33, 1, 0.32, 1);
      }
      .login-field-block.is-reserving-header {
        padding-top: 22px;
      }
      .login-float-outer {
        position: relative;
        border-radius: 14px;
        transition: box-shadow 0.35s ease 0.05s, border-color 0.3s ease;
        border: 1px solid rgba(255, 200, 160, 0.14);
        background: rgba(12, 9, 7, 0.42);
      }
      .login-float-outer:focus-within {
        border-color: rgba(255, 185, 110, 0.55) !important;
        box-shadow:
          0 0 0 3px rgba(255, 175, 90, 0.22),
          0 0 22px rgba(255, 160, 70, 0.28),
          0 0 42px rgba(200, 100, 40, 0.12);
      }
      .login-float-inner {
        position: relative;
        display: block;
      }
      .login-float-label {
        position: absolute;
        pointer-events: none;
        left: 50%;
        top: 50%;
        width: calc(100% - 96px);
        max-width: calc(100% - 96px);
        text-align: center;
        transform: translate3d(-50%, -50%, 0);
        font-size: 14px;
        font-weight: 600;
        color: rgba(210, 185, 165, 0.78);
        transition:
          top 0.5s cubic-bezier(0.33, 1, 0.32, 1),
          transform 0.5s cubic-bezier(0.33, 1, 0.32, 1),
          font-size 0.5s cubic-bezier(0.33, 1, 0.32, 1),
          font-weight 0.35s ease,
          color 0.35s ease,
          letter-spacing 0.3s ease;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        z-index: 2;
        transform-origin: center center;
        backface-visibility: hidden;
      }
      /* رأس فوق الصندوق بالكامل — النص في المنتصف فوق الإطار */
      .login-float-outer.is-hint-above .login-float-label {
        top: 0;
        left: 50%;
        width: calc(100% - 96px);
        max-width: calc(100% - 96px);
        text-align: center;
        font-size: 12px;
        font-weight: 700;
        color: rgba(255, 220, 185, 0.98);
        transform: translate3d(-50%, calc(-100% - 11px), 0);
        letter-spacing: 0.02em;
      }
      .login-float-input {
        width: 100%;
        box-sizing: border-box;
        border: none !important;
        background: transparent !important;
        border-radius: 14px;
        color: #fdf6f0;
        font-size: 14px;
        outline: none !important;
        box-shadow: none !important;
        transition: padding 0.5s cubic-bezier(0.33, 1, 0.32, 1);
      }
      .login-float-input::placeholder {
        opacity: 0;
      }
      .login-float-inner.is-loft .login-float-input {
        padding-top: 12px;
        padding-bottom: 12px;
      }
      .login-float-inner:not(.is-loft) .login-float-input {
        padding-top: 14px;
        padding-bottom: 14px;
      }
      .login-remember-hit {
        transition:
          background 0.28s ease,
          border-color 0.32s ease 0.04s,
          box-shadow 0.35s ease 0.06s;
      }
      .login-remember-hit:hover:not(.login-remember-disabled) {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 195, 120, 0.42) !important;
        box-shadow:
          0 0 0 2px rgba(255, 175, 90, 0.18),
          0 0 20px rgba(255, 160, 70, 0.22),
          0 1px 0 rgba(255,255,255,0.05) inset;
      }
      .login-remember-hit.login-remember-checked {
        border-color: rgba(255, 185, 110, 0.5) !important;
        box-shadow:
          0 0 0 3px rgba(255, 175, 90, 0.2),
          0 0 24px rgba(255, 150, 60, 0.28),
          0 1px 0 rgba(255,255,255,0.06) inset;
      }
      .login-submit-btn {
        transition: transform 0.22s ease, box-shadow 0.22s ease, opacity 0.22s ease;
      }
      .login-submit-btn:not(:disabled):hover {
        transform: translateY(-4px);
        box-shadow: 0 20px 40px rgba(232, 93, 42, 0.48);
      }
      .login-submit-btn:not(:disabled):active {
        transform: translateY(-1px);
      }
      .login-submit-btn:disabled:hover {
        transform: none;
      }
      .login-remember-native {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        border: 0;
        clip: rect(0, 0, 0, 0);
        overflow: hidden;
        white-space: nowrap;
      }
      .login-remember-hit:focus-within {
        outline: none;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `;
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault?.();
      const u = username.trim();
      const p = password;

      if (!u && !p) {
        setError('الرجاء ادخال كلمة السر واسم المستخدم');
        return;
      }
      if (!u) {
        setError('الرجاء ادخال اسم المستخدم');
        return;
      }
      if (!p) {
        setError('الرجاء ادخال كلمة السر');
        return;
      }

      setError('');
      setLoading(true);
      try {
        const res = await loginBarber(u, p);
        const inner = res?.data;
        const barber =
          inner?.barber ??
          (inner && typeof inner.id !== 'undefined' ? inner : null) ??
          res?.barber ??
          null;
        if (!barber?.id) {
          throw new Error('استجابة غير صالحة من الخادم');
        }
        const session = writeSession(barber);
        persistSavedLoginPreference(rememberMe, u.trim().toLowerCase());
        onLoginSuccess(session);
      } catch (err) {
        const msg = err?.message || '';
        if (
          msg === 'Failed to fetch' ||
          err?.name === 'TypeError' ||
          /network|load failed|fetch/i.test(msg)
        ) {
          setError(
            'تعذر الاتصال بالخادم. تحقق من الإنترنت أو أن عنوان الـ API في الإعدادات يشير لخادمك.'
          );
        } else {
          setError(msg || 'اسم المستخدم أو كلمة المرور غير صحيحة');
        }
      } finally {
        setLoading(false);
      }
    },
    [username, password, rememberMe, onLoginSuccess]
  );

  return (
    <div className="login-page-shell" style={styles.page} dir="rtl">
        <div
         className="login-page-bg"
         style={{
         ...styles.bgImage,
         backgroundImage: `url(${loginBg})`,
          }}
         aria-hidden
         />
      <div className="login-page-overlay-1" style={styles.bgGradient} aria-hidden />
      <div className="login-page-overlay-2" style={styles.bgVignette} aria-hidden />
      <div className="login-page-overlay-3" style={styles.bgDepth} aria-hidden />

      <div className="login-page-content" style={styles.content}>
        <div className="login-page-card-enter" style={styles.card}>
          <div className="login-brand-block-wrap" style={styles.brandBlock}>
            {/* صف واحد: كرسي بجانب كلمة Barb (LTR للحفاظ على الترتيب) */}
            <div className="login-brand-row" style={styles.brandRow} dir="ltr">
  <h1 className="login-brand-barb" aria-label="Barb">
    <span style={styles.brandLetterB}>B</span>
    <span style={styles.brandRest}>arb</span>
  </h1>

  <div className="login-chair-stage" aria-hidden>
    <img
      src={loginChair}
      alt=""
      className="login-chair-animated"
      style={styles.chairImage}
      decoding="async"
    />
  </div>
</div>
            <p style={styles.subtitle}>تسجيل الدخول للوصول إلى لوحة تحكم الحلاق</p>
          </div>

          <form className="login-form-stack" onSubmit={handleSubmit} style={styles.form}>
            {error ? (
              <div style={styles.errorBox} role="alert">
                {error}
              </div>
            ) : null}

            <label
              className={`login-field-block${usernameHintAbove ? ' is-reserving-header' : ''}`}
              style={styles.labelPlain}
            >
              <span className="sr-only">اسم المستخدم</span>
              <div
                className={`login-float-outer${usernameHintAbove ? ' is-hint-above' : ''}`}
                style={styles.floatOuter}
              >
                <UserRound size={18} strokeWidth={2.2} style={styles.inputIconStart} />
                <div
                  className={`login-float-inner ${usernameHintAbove ? 'is-loft' : ''}`}
                >
                  <span className="login-float-label" aria-hidden="true">
                    اسم المستخدم
                  </span>
                  <input
                    type="text"
                    name="username"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setUserFocused(true)}
                    onBlur={() => setUserFocused(false)}
                    className="login-float-input"
                    style={styles.floatInputUser}
                    disabled={loading}
                  />
                </div>
              </div>
            </label>

            <label
              className={`login-field-block${passwordHintAbove ? ' is-reserving-header' : ''}`}
              style={styles.labelPlain}
            >
              <span className="sr-only">كلمة المرور</span>
              <div
                className={`login-float-outer login-float-password${
                  passwordHintAbove ? ' is-hint-above' : ''
                }`}
                style={styles.floatOuter}
              >
                <Lock size={18} strokeWidth={2.2} style={styles.inputIconStart} />
                <div
                  className={`login-float-inner ${passwordHintAbove ? 'is-loft' : ''}`}
                >
                  <span className="login-float-label" aria-hidden="true">
                    كلمة المرور
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPassFocused(true)}
                    onBlur={() => setPassFocused(false)}
                    className="login-float-input"
                    style={styles.floatInputPass}
                    disabled={loading}
                  />
                </div>
                <button
                  type="button"
                  aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                  onClick={() => setShowPassword((v) => !v)}
                  style={styles.eyeBtn}
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <div style={styles.rememberWrap}>
              <label
                htmlFor="login-remember-username"
                className={`login-remember-hit${rememberMe ? ' login-remember-checked' : ''}${
                  loading ? ' login-remember-disabled' : ''
                }`}
                style={{
                  ...styles.rememberHit,
                  ...(loading ? styles.rememberHitDisabled : {}),
                }}
              >
                <input
                  id="login-remember-username"
                  type="checkbox"
                  className="login-remember-native"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                  aria-describedby="login-remember-hint"
                />
                <span
                  style={{
                    ...styles.rememberBox,
                    ...(rememberMe ? styles.rememberBoxChecked : styles.rememberBoxUnchecked),
                  }}
                  aria-hidden
                >
                  {rememberMe ? (
                    <Check size={11} strokeWidth={3.2} color="#2c1810" style={styles.rememberCheckIcon} />
                  ) : null}
                </span>
                <span style={styles.rememberTextBlock}>
                  <span style={styles.rememberTitle}>تذكر اسم المستخدم على هذا الجهاز</span>
                  <span id="login-remember-hint" style={styles.rememberHint}>
                    لن يتم حفظ كلمة المرور لأسباب أمنية.
                  </span>
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              style={{
                ...styles.submitBtn,
                ...(loading ? styles.submitBtnDisabled : {}),
              }}
              disabled={loading}
            >
              {loading ? 'جاري التحقق...' : 'تسجيل الدخول'}
            </button>
          </form>

          <p style={styles.footerNote}>حسابات الحلّاق تُدار يدويًا — لا يوجد تسجيل عام.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    width: '100%',
    overflow: 'hidden',
    fontFamily: '"Cairo", Arial, Tahoma, sans-serif',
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
  /** Soft vignette */
  bgVignette: {
    position: 'absolute',
    inset: 0,
    zIndex: 2,
    pointerEvents: 'none',
    background:
      'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 0%, rgba(5,3,2,0.55) 100%)',
  },
  /** Subtle depth / blur layer without heavy effect */
  bgDepth: {
    position: 'absolute',
    inset: 0,
    zIndex: 3,
    pointerEvents: 'none',
    backdropFilter: 'blur(0.5px)',
    WebkitBackdropFilter: 'blur(0.5px)',
  },
  content: {
  position: 'relative',
  zIndex: 4,
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 'clamp(10px, 3vw, 24px)',
  boxSizing: 'border-box',
  width: '100%',
},
  card: {
  position: 'relative',
  isolation: 'isolate',
  boxSizing: 'border-box',
  width: 'min(96vw, 560px)',
  maxWidth: '560px',
  maxHeight: 'calc(100vh - 24px)',
  overflowY: 'auto',
  padding: 'clamp(18px, 4vw, 34px) clamp(14px, 3.5vw, 28px) clamp(18px, 4vw, 28px)',
  borderRadius: 'clamp(18px, 3vw, 28px)',
  background: 'linear-gradient(165deg, rgba(28,20,16,0.68) 0%, rgba(18,12,10,0.74) 100%)',
  border: '1px solid rgba(255,230,210,0.16)',
  boxShadow: `
    0 4px 0 0 rgba(255,255,255,0.05) inset,
    0 40px 80px rgba(0,0,0,0.5),
    0 16px 36px rgba(0,0,0,0.32),
    inset 0 1px 0 rgba(255,255,255,0.06)
  `,
  backdropFilter: 'blur(32px) saturate(1.5)',
  WebkitBackdropFilter: 'blur(32px) saturate(1.5)',
},
  brandBlock: {
  textAlign: 'center',
  marginBottom: 'clamp(16px, 3vw, 24px)',
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
},
brandRow: {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'clamp(0px, 1.5vw, 12px)',
  marginBottom: 'clamp(8px, 2vw, 12px)',
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
  direction: 'ltr',
  overflow: 'visible',
  flexWrap: 'nowrap',
},

 chairImage: {
  /* الأبعاد والـ filter من كلاس login-chair-animated */
  background: 'transparent',
  border: 'none',
  boxShadow: 'none',
},
  
  brandLetterB: {
    color: '#d4b896',
    fontWeight: 800,
    textShadow: '0 2px 28px rgba(212,184,150,0.45), 0 1px 0 rgba(0,0,0,0.35)',
  },
  brandRest: {
    color: '#ffffff',
    fontWeight: 600,
    textShadow: '0 2px 20px rgba(0,0,0,0.35)',
  },
  subtitle: {
  margin: 'clamp(8px, 2vw, 12px) 0 0',
  fontSize: 'clamp(11px, 3vw, 15px)',
  lineHeight: 1.7,
  color: 'rgba(245,230,215,0.82)',
  fontWeight: 500,
  maxWidth: '300px',
  marginLeft: 'auto',
  marginRight: 'auto',
},
  form: {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  overflow: 'visible',
},
  errorBox: {
    padding: '12px 14px',
    borderRadius: '14px',
    background: 'rgba(180,40,40,0.22)',
    border: '1px solid rgba(255,120,120,0.28)',
    color: '#fecaca',
    fontSize: '13px',
    fontWeight: 600,
    textAlign: 'center',
  },
  labelPlain: {
    display: 'block',
    width: '100%',
    margin: 0,
    overflow: 'visible',
  },
  floatOuter: {
    position: 'relative',
    display: 'block',
  },
  inputIconStart: {
    position: 'absolute',
    right: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(200,170,150,0.55)',
    pointerEvents: 'none',
    zIndex: 3,
  },
  floatInputUser: {
    paddingLeft: '16px',
    paddingRight: '48px',
  },
  floatInputPass: {
    paddingLeft: '48px',
    paddingRight: '48px',
  },
  eyeBtn: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 4,
    background: 'transparent',
    border: 'none',
    color: 'rgba(200,170,150,0.65)',
    cursor: 'pointer',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
  },
  rememberWrap: {
    width: '100%',
    marginTop: '4px',
    marginBottom: '6px',
    display: 'flex',
    justifyContent: 'center',
  },
  rememberHit: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 'clamp(12px, 3vw, 14px)',
    width: '100%',
    maxWidth: '100%',
    padding: 'clamp(12px, 3vw, 14px) clamp(14px, 3.5vw, 16px)',
    boxSizing: 'border-box',
    borderRadius: '16px',
    cursor: 'pointer',
    userSelect: 'none',
    border: '1px solid rgba(255, 215, 190, 0.1)',
    background:
      'linear-gradient(165deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)',
    boxShadow: '0 1px 0 rgba(255,255,255,0.04) inset',
  },
  rememberHitDisabled: {
    opacity: 0.55,
    cursor: 'not-allowed',
  },
  rememberBox: {
    position: 'relative',
    flexShrink: 0,
    width: '19px',
    height: '19px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    transition:
      'background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease',
  },
  rememberBoxUnchecked: {
    border: '1.5px solid rgba(255, 200, 160, 0.28)',
    background: 'rgba(8, 6, 5, 0.45)',
    boxShadow: '0 2px 6px rgba(0,0,0,0.25) inset',
  },
  rememberBoxChecked: {
    border: '1.5px solid rgba(232, 140, 80, 0.65)',
    background: 'linear-gradient(145deg, #f0a060 0%, #e85d2a 48%, #c2410c 100%)',
    boxShadow: `
      0 0 0 1px rgba(255,200,160,0.25),
      0 4px 14px rgba(232, 93, 42, 0.35),
      inset 0 1px 0 rgba(255,255,255,0.22)
    `,
    transform: 'scale(1.02)',
  },
  rememberCheckIcon: {
    display: 'block',
    filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.35))',
  },
  rememberTextBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
    minWidth: 0,
    flex: 1,
    textAlign: 'right',
  },
  rememberTitle: {
    fontSize: 'clamp(13px, 3.2vw, 14.5px)',
    fontWeight: 700,
    color: 'rgba(248, 236, 224, 0.96)',
    lineHeight: 1.45,
    letterSpacing: '0.01em',
  },
  rememberHint: {
    fontSize: 'clamp(10.5px, 2.6vw, 11.5px)',
    fontWeight: 500,
    lineHeight: 1.5,
    color: 'rgba(175, 158, 142, 0.72)',
  },
  submitBtn: {
  marginTop: '4px',
  padding: '13px 18px',
  borderRadius: '14px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '15px',
  fontWeight: 800,
  color: '#2b1810',
  background: 'linear-gradient(135deg, #ffb080 0%, #e85d2a 45%, #c2410c 100%)',
  boxShadow: '0 14px 32px rgba(232, 93, 42, 0.35)',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease',
},
  submitBtnDisabled: {
    opacity: 0.65,
    cursor: 'not-allowed',
    boxShadow: 'none',
  },
  footerNote: {
  marginTop: '16px',
  textAlign: 'center',
  fontSize: '10px',
  color: 'rgba(180,160,140,0.5)',
  lineHeight: 1.5,
},
};

export default LoginPage;
