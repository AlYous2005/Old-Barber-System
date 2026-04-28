import { useState } from 'react';

function usePressableButtons() {
  const [pressedButton, setPressedButton] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  const getPressHandlers = (buttonKey) => ({
    onMouseDown: () => setPressedButton(buttonKey),
    onMouseUp: () => setPressedButton(null),
    onMouseEnter: () => setHoveredButton(buttonKey),
    onMouseLeave: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
    onTouchStart: () => setPressedButton(buttonKey),
    onTouchEnd: () => {
      setPressedButton(null);
      setHoveredButton(null);
    },
  });

  const getPressableStyle = (baseStyle, buttonKey) => ({
    ...baseStyle,
    transition: 'transform 0.1s ease, box-shadow 0.12s ease, opacity 0.12s ease',
    transform:
      pressedButton === buttonKey
        ? 'translateY(3px)'
        : hoveredButton === buttonKey
          ? 'translateY(-2px)'
          : 'translateY(0)',
    boxShadow:
      pressedButton === buttonKey
        ? '0 4px 10px rgba(0,0,0,0.14)'
        : hoveredButton === buttonKey
          ? '0 14px 24px rgba(0,0,0,0.10)'
          : baseStyle.boxShadow || '0 8px 18px rgba(0,0,0,0.08)',
    opacity: hoveredButton === buttonKey ? 0.98 : 1,
  });

  return {
    getPressHandlers,
    getPressableStyle,
  };
}

export default usePressableButtons;