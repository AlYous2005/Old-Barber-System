import { useState } from 'react';
import styles from '../../styles/achievementsSummaryStyles';

function FilterPillButton({ active, onClick, children, ariaPressed }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const inactiveIdle = '0 2px 6px rgba(15,23,42,0.06)';
  const activeIdle = '0 10px 22px rgba(20, 83, 45, 0.25)';
  let boxShadow = active ? activeIdle : inactiveIdle;

  if (hovered && !pressed) {
    boxShadow = active
      ? '0 16px 34px rgba(20, 83, 45, 0.38)'
      : '0 10px 24px rgba(15, 23, 42, 0.14)';
  } else if (pressed) {
    boxShadow = active
      ? '0 4px 14px rgba(20, 83, 45, 0.28)'
      : '0 2px 8px rgba(15,23,42,0.09)';
  }

  return (
    <button
      type="button"
      aria-pressed={ariaPressed}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => {
        setPressed(false);
        setHovered(false);
      }}
      style={{
        ...styles.filterPill,
        ...(active ? styles.filterPillActive : {}),
        transform: pressed ? 'translateY(2px)' : hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow,
        transition:
          'transform 0.14s ease, box-shadow 0.22s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease',
      }}
    >
      {children}
    </button>
  );
}

export default FilterPillButton;