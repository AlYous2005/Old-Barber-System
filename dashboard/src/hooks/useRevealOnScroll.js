import { useEffect, useRef, useState } from 'react';

function useRevealOnScroll(options = {}) {
  const {
    threshold = 0.16,
    root = null,
    rootMargin = '0px 0px -8% 0px',
    once = true,
  } = options;

  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const target = elementRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, once]);

  return { elementRef, isVisible };
}

export default useRevealOnScroll;