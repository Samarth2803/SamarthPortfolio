import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline gradient scroll progress bar anchored to the top viewport edge.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[130] h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
    />
  );
}
