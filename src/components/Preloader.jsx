import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PRELOADER_SESSION_KEY = 'thanima_preloader_seen';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(PRELOADER_SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // ignore sessionStorage errors
    }
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'var(--accent-maroon)',
            color: 'var(--bg-cream)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            pointerEvents: 'none',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
              letterSpacing: '0.06em',
              fontWeight: 500,
              lineHeight: 1,
            }}
          >
            Thanima
          </motion.div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: '1px',
              backgroundColor: 'rgba(242, 233, 218, 0.45)',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          >
            Draped in Kerala Heritage
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
