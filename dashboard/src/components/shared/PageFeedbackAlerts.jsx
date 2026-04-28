import { useLayoutEffect } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const STYLE_ID = 'page-feedback-toast-keyframes';

export default function PageFeedbackAlerts({ successMessage, errorMessage }) {
  useLayoutEffect(() => {
    if (document.getElementById(STYLE_ID)) return undefined;
    const el = document.createElement('style');
    el.id = STYLE_ID;
    el.textContent = `
      @keyframes pageFeedbackIn {
        from {
          opacity: 0;
          transform: translateY(-10px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      .page-feedback-toast-anim {
        animation: pageFeedbackIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (prefers-reduced-motion: reduce) {
        .page-feedback-toast-anim { animation: none; }
      }
    `;
    document.head.appendChild(el);
    return undefined;
  }, []);

  return (
    <>
      {successMessage ? (
        <div
          className="page-feedback-toast-anim"
          style={alertStyles.successToast}
          role="status"
          aria-live="polite"
        >
          <span style={alertStyles.successToastIconWrap} aria-hidden>
            <CheckCircle2 size={20} strokeWidth={2.35} />
          </span>
          <span style={alertStyles.feedbackToastText}>{successMessage}</span>
        </div>
      ) : null}
      {errorMessage ? (
        <div className="page-feedback-toast-anim" style={alertStyles.errorToast} role="alert">
          <span style={alertStyles.errorToastIconWrap} aria-hidden>
            <AlertCircle size={20} strokeWidth={2.35} />
          </span>
          <span style={alertStyles.feedbackToastText}>{errorMessage}</span>
        </div>
      ) : null}
    </>
  );
}

const alertStyles = {
  successToast: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    maxWidth: '100%',
    padding: '14px 18px',
    borderRadius: '18px',
    background: 'linear-gradient(180deg, #f8faf8 0%, #eef6f0 100%)',
    color: '#1e4a32',
    border: '1px solid rgba(120, 168, 140, 0.38)',
    boxShadow:
      '0 14px 38px rgba(15, 23, 42, 0.1), 0 2px 10px rgba(62, 38, 26, 0.06), inset 0 1px 0 rgba(255,255,255,0.75)',
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: 1.5,
    textAlign: 'center',
    boxSizing: 'border-box',
    marginBottom: '16px',
  },

  successToastIconWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    minWidth: '38px',
    borderRadius: '999px',
    background: 'rgba(74, 124, 92, 0.14)',
    color: '#2d6a45',
    flexShrink: 0,
    boxShadow: '0 4px 12px rgba(45, 106, 69, 0.12)',
  },

  errorToast: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    maxWidth: '100%',
    padding: '14px 18px',
    borderRadius: '18px',
    background: 'linear-gradient(180deg, #fffafa 0%, #fcefef 100%)',
    color: '#7f1d1d',
    border: '1px solid rgba(248, 113, 113, 0.35)',
    boxShadow:
      '0 14px 38px rgba(15, 23, 42, 0.08), 0 2px 10px rgba(62, 38, 26, 0.05), inset 0 1px 0 rgba(255,255,255,0.65)',
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: 1.5,
    textAlign: 'center',
    boxSizing: 'border-box',
    marginBottom: '16px',
  },

  errorToastIconWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    minWidth: '38px',
    borderRadius: '999px',
    background: 'rgba(220, 80, 80, 0.1)',
    color: '#b91c1c',
    flexShrink: 0,
    boxShadow: '0 4px 12px rgba(185, 28, 28, 0.1)',
  },

  feedbackToastText: {
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'center',
  },
};
