import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import styles from '../../styles/achievementsSummaryStyles';

function DayDatePickerField({ value, onChange, disabled }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);

  let boxShadow = '0 2px 6px rgba(15,23,42,0.06)';
  if (focused) {
    boxShadow = '0 0 0 3px rgba(184, 119, 74, 0.22), 0 10px 24px rgba(15, 23, 42, 0.12)';
  } else if (hovered && !pressed) {
    boxShadow = '0 10px 24px rgba(15, 23, 42, 0.14)';
  } else if (pressed) {
    boxShadow = '0 2px 8px rgba(15,23,42,0.09)';
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '8px 14px 8px 12px',
        borderRadius: '999px',
        border: focused ? '1px solid rgba(184, 119, 74, 0.55)' : '1px solid #e2e8f0',
        background: '#fff',
        boxShadow,
        transform: pressed ? 'translateY(2px)' : hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition:
          'transform 0.14s ease, box-shadow 0.22s ease, border-color 0.2s ease, background 0.2s ease',
        opacity: disabled ? 0.55 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      <CalendarDays size={17} strokeWidth={2.2} style={{ color: '#64748b', flexShrink: 0 }} />
      <span style={styles.dayPickerInnerLabel}>اختر اليوم</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.dayPickerInput}
      />
    </div>
  );
}

export default DayDatePickerField;