import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Tactile 3D perspective tilt + cursor-tracking spotlight sheen wrapper.
 * Automatically relaxes cleanly on pointer leave and respects touch devices.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 5.5,
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  enableTilt = true,
  ...rest
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 24, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springCfg);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(360px circle at ${x}px ${y}px, ${spotlightColor}, transparent 62%)`
  );

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative ${className}`}
      {...rest}
    >
      {/* Dynamic cursor spotlight sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      {children}
    </motion.div>
  );
}
