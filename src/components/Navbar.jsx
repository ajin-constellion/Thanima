import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Kasavu Sarees', to: '/kasavu-sarees' },
  { label: 'Kuthampully Silk', to: '/kuthampully-silk' },
  { label: 'Tissue & Mural', to: '/tissue-mural' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className={`vastra-nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="vastra-nav-container">
          {/* Mobile Menu Toggle */}
          <button
            className="vastra-nav-mobile-btn"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>

          {/* Left Navigation Links (Desktop / Tablet) */}
          <nav className="vastra-nav-links" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`vastra-nav-link ${active ? 'is-active' : ''}`}
                >
                  <span>{link.label}</span>
                  <span className="vastra-nav-line" />
                </Link>
              );
            })}
          </nav>

          {/* Center Brand Wordmark */}
          <Link to="/" className="vastra-nav-logo">
            <h4>Thanima</h4>
          </Link>

          {/* Right Action Icons (Wishlist & Bag) */}
          <div className="vastra-nav-actions">
            <button
              className="vastra-icon-btn"
              aria-label="Open wishlist"
              onClick={() => setIsWishlistOpen(true)}
            >
              <Heart size={19} strokeWidth={1.7} />
              <span className="vastra-badge">{wishlist.length}</span>
            </button>

            <button
              className="vastra-icon-btn"
              aria-label="Open shopping bag"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={19} strokeWidth={1.7} />
              <span className="vastra-badge">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="vastra-mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="vastra-mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="vastra-mobile-drawer-head">
                <span className="font-display" style={{ fontSize: '1.75rem', color: 'var(--accent-maroon)' }}>
                  Thanima
                </span>
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <nav className="vastra-mobile-links">
                <Link to="/" className="vastra-mobile-link">
                  Home
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} className="vastra-mobile-link">
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="vastra-mobile-foot">
                <p>Draped in Kerala Heritage</p>
                <span>hello@thanima.in</span>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
