import { Settings2 } from 'lucide-react';

function SettingsPageHeader({ styles, animateIn }) {
  return (
    <div
      style={{
        ...styles.headerRow,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      <div style={styles.titleWrap}>
        <span style={styles.titleIconWrap}>
          <Settings2 size={20} strokeWidth={2.4} />
        </span>
        <h2 style={styles.sectionTitle}>إعدادات الحلاق</h2>
      </div>
    </div>
  );
}

export default SettingsPageHeader;