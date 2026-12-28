import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#fafbff] dark:bg-[#04060c]"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-2xl border border-transparent border-t-cyan-500 border-r-purple-500"
            />
            <motion.span
              animate={{ scale: [0.92, 1.06, 0.92], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-300/60 bg-gradient-to-br from-cyan-500/15 via-indigo-500/15 to-purple-500/15 font-mono text-lg font-bold tracking-tight text-indigo-600 dark:border-white/15 dark:from-cyan-500/20 dark:via-indigo-500/20 dark:to-purple-500/20 dark:text-cyan-300"
            >
              SP
            </motion.span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400"
          >
            Initializing Portfolio
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
