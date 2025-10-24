import { useState, useEffect } from 'react';

/**
 * Custom hook to track scroll position
 * Uses requestAnimationFrame for smooth performance
 * Returns normalized scroll value (0-1) based on page height
 */
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollPosition = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      
      setScrollY(scrolled);
      setScrollProgress(maxScroll > 0 ? scrolled / maxScroll : 0);
      
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollPosition);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollPosition(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { scrollY, scrollProgress };
};

/**
 * Custom hook to track mouse position
 * Uses requestAnimationFrame for smooth performance
 * Returns normalized mouse position (-1 to 1 for both x and y)
 */
export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [normalizedPosition, setNormalizedPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let ticking = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const updateMousePosition = () => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // Normalize to -1 to 1 range
      const normalizedX = (lastMouseX - centerX) / centerX;
      const normalizedY = (lastMouseY - centerY) / centerY;
      
      setMousePosition({ x: lastMouseX, y: lastMouseY });
      setNormalizedPosition({ x: normalizedX, y: normalizedY });
      
      ticking = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;

      if (!ticking) {
        window.requestAnimationFrame(updateMousePosition);
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return { mousePosition, normalizedPosition };
};

/**
 * Custom hook to track window dimensions
 * Useful for responsive parallax calculations
 */
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    let timeoutId: number;

    const handleResize = () => {
      // Debounce resize events
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return windowSize;
};
