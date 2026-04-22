import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

/**
 * عند تجاوز النص لعرض الحاوية يُعرض بنمط ماركي متحرك بدل القص (...).
 */
export default function MarqueeText({
  text,
  children,
  style = {},
  containerStyle = {},
  speedPxPerSec = 28,
  gapPx = 48,
  dir = 'ltr',
}) {
  const display = text ?? children ?? '';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '') || 'mq';
  const outerRef = useRef(null);
  const measureRef = useRef(null);
  const [loopWidth, setLoopWidth] = useState(0);
  const [active, setActive] = useState(false);

  const measure = () => {
    const w = measureRef.current?.scrollWidth ?? 0;
    const cw = outerRef.current?.clientWidth ?? 0;
    setActive(w > cw + 4);
    setLoopWidth(w);
  };

  useLayoutEffect(() => {
    measure();
  }, [display]);

  useEffect(() => {
    const ro =
      typeof ResizeObserver !== 'undefined' && outerRef.current
        ? new ResizeObserver(() => measure())
        : null;
    if (ro && outerRef.current) ro.observe(outerRef.current);
    return () => ro?.disconnect();
  }, [display]);

  const trackPx = loopWidth + gapPx;
  const durationSec = active && trackPx > 0 ? Math.max(8, trackPx / speedPxPerSec) : 0;

  if (!active) {
    return (
      <span
        ref={outerRef}
        dir={dir}
        style={{
          display: 'block',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          ...containerStyle,
        }}
      >
        <span ref={measureRef} style={{ ...style, display: 'inline-block' }}>
          {display}
        </span>
      </span>
    );
  }

  const animName = `mq-${uid}`;

  return (
    <span
      ref={outerRef}
      dir={dir}
      style={{
        display: 'block',
        overflow: 'hidden',
        position: 'relative',
        ...containerStyle,
      }}
    >
      <style>{`
        @keyframes ${animName} {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-${trackPx}px, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .mq-run-${uid} { animation: none !important; }
        }
      `}</style>
      <span
        className={`mq-run-${uid}`}
        style={{
          display: 'inline-flex',
          flexDirection: 'row',
          whiteSpace: 'nowrap',
          animation: `${animName} ${durationSec}s linear infinite`,
          willChange: 'transform',
        }}
      >
        <span ref={measureRef} style={{ ...style, display: 'inline-block', paddingInlineEnd: `${gapPx}px` }}>
          {display}
        </span>
        <span style={{ ...style, display: 'inline-block', paddingInlineEnd: `${gapPx}px` }}>{display}</span>
      </span>
    </span>
  );
}
