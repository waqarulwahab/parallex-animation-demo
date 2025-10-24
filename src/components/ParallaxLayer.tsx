import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export interface ParallaxLayerProps {
  /** Unique identifier for the layer */
  id: string;
  /** Image source path (e.g., '/assets/layer1.jpg') */
  imageSrc: string;
  /** Alt text for accessibility */
  alt: string;
  /** Scroll speed multiplier (0.5 = slower, 2 = faster) */
  scrollSpeed: number;
  /** Mouse parallax intensity (0 = none, 1 = normal, 2 = strong) */
  mouseIntensity: number;
  /** Z-index for layer stacking */
  zIndex: number;
  /** Optional: Enable looping animation for this layer */
  enableLoop?: boolean;
  /** Optional: Loop animation duration in seconds */
  loopDuration?: number;
  /** Optional: Custom opacity (0-1) */
  opacity?: number;
  /** Optional: Blur amount in pixels */
  blur?: number;
  /** Optional: Custom CSS classes */
  className?: string;
  /** Normalized mouse position from parent (-1 to 1) */
  mouseX?: number;
}

/**
 * ParallaxLayer Component
 * 
 * Renders an individual parallax layer with:
 * - Scroll-based vertical movement
 * - Mouse-based X/Y offset
 * - Optional looping animation
 * - Framer Motion spring physics
 * 
 * To customize:
 * 1. Replace imageSrc with your actual JPG/PNG path
 * 2. Adjust scrollSpeed (higher = faster scroll parallax)
 * 3. Adjust mouseIntensity (higher = more mouse movement)
 * 4. Set enableLoop={true} for continuous animation
 */
const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  id,
  imageSrc,
  alt,
  scrollSpeed,
  mouseIntensity,
  zIndex,
  enableLoop = false,
  loopDuration = 60,
  opacity = 1,
  blur = 0,
  className = '',
  mouseX = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress to pixel movement
  // Negative values move up as you scroll down (parallax effect)
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -300 * scrollSpeed] // Adjust the 300 value for more/less movement
  );
  
  // Apply smooth spring physics to scroll movement
  const ySmooth = useSpring(y, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate mouse-based offset
  const mouseOffsetX = mouseX * mouseIntensity * 20; // 20px max movement

  // Spring animation for mouse movement
  const mouseXSpring = useSpring(mouseOffsetX, {
    stiffness: 150,
    damping: 20
  });

  return (
    <motion.div
      ref={ref}
      id={id}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{
        zIndex,
        y: ySmooth,
        x: mouseXSpring,
        opacity,
        filter: blur > 0 ? `blur(${blur}px)` : 'none',
      }}
    >
      <div 
        className={`relative w-full h-full ${enableLoop ? 'overflow-hidden' : ''}`}
      >
        {enableLoop ? (
          // Looping animation layer using CSS keyframes
          <div 
            className="absolute inset-0 flex"
            style={{
              width: '200%', // Double width for seamless loop
            }}
          >
            <div
              className="w-1/2 h-full bg-cover bg-center animate-drift"
              style={{
                backgroundImage: `url(${imageSrc})`,
                animationDuration: `${loopDuration}s`,
              }}
              role="img"
              aria-label={alt}
            />
            {/* Duplicate for seamless loop */}
            <div
              className="w-1/2 h-full bg-cover bg-center animate-drift"
              style={{
                backgroundImage: `url(${imageSrc})`,
                animationDuration: `${loopDuration}s`,
              }}
              role="img"
              aria-hidden="true"
            />
          </div>
        ) : (
          // Static parallax layer
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${imageSrc})`,
              // Scale up slightly to prevent gaps during parallax movement
              transform: 'scale(1.1)',
            }}
            role="img"
            aria-label={alt}
          />
        )}
      </div>
    </motion.div>
  );
};

export default ParallaxLayer;
