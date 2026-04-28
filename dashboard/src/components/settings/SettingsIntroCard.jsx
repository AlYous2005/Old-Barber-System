import { Sparkles } from 'lucide-react';

function SettingsIntroCard({ styles, animateIn }) {
  return (
    <div
      style={{
        ...styles.introCard,
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateY(0)' : 'translateY(18px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
        transitionDelay: '0.06s',
      }}
    >
      <div style={styles.introCardContent}>
        <span style={styles.introIconWrap}>
          <Sparkles size={18} strokeWidth={2.4} />
        </span>

        <div style={styles.introTextWrap}>
          <h3 style={styles.introTitle}>تخصيص الإعدادات</h3>
          <p style={styles.introText}>
            يمكنك تعديل مدة التذكير قبل الموعد ومدة السماح للتأخير بما يناسب
            أسلوب عمل الحلاق
          </p>
        </div>
      </div>
    </div>
  );
}

export default SettingsIntroCard;