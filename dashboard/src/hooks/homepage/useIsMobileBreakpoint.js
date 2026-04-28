import { useEffect, useState } from 'react';

function useIsMobileBreakpoint(maxWidth = 900) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= maxWidth : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= maxWidth);

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [maxWidth]);

  return isMobile;
}

export default useIsMobileBreakpoint;