import { Save, RotateCcw } from 'lucide-react';

function SettingsActionsRow({
  styles,
  animateIn,
  isMobile,
  isSaving,
  handleSave,
  handleReset,
  getPressHandlers,
  getPressableStyle,
}) {
  return (
    <div
      style={{
        ...styles.actionsRow,
        ...(isMobile ? styles.actionsRowMobile : {}),
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.42s ease, transform 0.42s ease',
        transitionDelay: '0.28s',
      }}
    >
      <button
        type="button"
        onClick={handleSave}
        disabled={isSaving}
        {...getPressHandlers('save-settings')}
        style={getPressableStyle(
          {
            ...styles.primaryButton,
            ...(isMobile ? styles.fullWidthButton : {}),
          },
          'save-settings'
        )}
      >
        <span style={styles.buttonContent}>
          <Save size={16} strokeWidth={2.4} />
          <span>{isSaving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</span>
        </span>
      </button>

      <button
        type="button"
        onClick={handleReset}
        disabled={isSaving}
        {...getPressHandlers('reset-settings')}
        style={getPressableStyle(
          {
            ...styles.secondaryButton,
            ...(isMobile ? styles.fullWidthButton : {}),
          },
          'reset-settings'
        )}
      >
        <span style={styles.buttonContent}>
          <RotateCcw size={16} strokeWidth={2.4} />
          <span>إعادة تعيين</span>
        </span>
      </button>
    </div>
  );
}

export default SettingsActionsRow;