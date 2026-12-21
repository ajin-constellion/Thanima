import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section
      style={{
        minHeight: '78svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '128px var(--section-pad-x) 80px',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '520px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4.5rem, 12vw, 7rem)',
            lineHeight: 0.95,
            color: 'var(--accent-copper)',
            fontWeight: 600,
          }}
        >
          404
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            color: 'var(--accent-maroon)',
          }}
        >
          Weaving Not Found
        </h1>
        <p
          style={{
            fontSize: '0.96rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '8px',
          }}
        >
          The page you are looking for may have moved or no longer exists. Explore our
          handwoven Kasavu, Kuthampully silk, and tissue sarees instead.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
          }}
        >
          <Link to="/" className="btn-primary">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <Link to="/kasavu-sarees" className="btn-outline">
            <Sparkles size={16} /> Browse Kasavu Sarees
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
