import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * Subtle desktop-only custom cursor. Automatically disables itself on touch
 * devices or when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.45 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);
  const dotX = useSpring(-100, { damping: 40, stiffness: 700, mass: 0.1 });
  const dotY = useSpring(-100, { damping: 40, stiffness: 700, mass: 0.1 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      setVisible(true);
      x.set(e.clientX);
      y.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      const target = e.target;
      const interactive = target?.closest?.('a, button, input, textarea, select, [role="button"], [role="tab"]');
      setHovering(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [x, y, dotX, dotY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[150]" aria-hidden="true">
      <motion.div
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 46 : 28,
          height: hovering ? 46 : 28,
          opacity: visible ? 0.85 : 0,
          borderColor: hovering ? 'rgba(168, 85, 247, 0.75)' : 'rgba(56, 189, 248, 0.5)',
          backgroundColor: hovering ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 rounded-full border backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.5 : 1 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]"
      />
    </div>
  );
}
