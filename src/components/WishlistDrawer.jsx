import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Drawer.css';

export default function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addToCart } = useStore();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsWishlistOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWishlistOpen, setIsWishlistOpen]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <motion.div
          className="drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWishlistOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="wishlist-drawer-title"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <div className="drawer-title-group">
                <Heart size={20} color="var(--accent-maroon)" aria-hidden="true" />
                <h3 id="wishlist-drawer-title">Wishlist ({wishlist.length})</h3>
              </div>
              <button className="drawer-close" aria-label="Close wishlist" onClick={() => setIsWishlistOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="drawer-body">
              {wishlist.length === 0 ? (
                <div className="drawer-empty">
                  <Heart size={42} strokeWidth={1.2} color="var(--accent-copper)" />
                  <p>Your wishlist is empty.</p>
                  <span>Tap the heart on any Kasavu, Kuthampully, or tissue saree to save it here.</span>
                  <Link to="/kasavu-sarees" className="btn-primary" onClick={() => setIsWishlistOpen(false)}>
                    Browse Kasavu Sarees
                  </Link>
                </div>
              ) : (
                <div className="drawer-items">
                  {wishlist.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="drawer-item"
                    >
                      <Link
                        to={`/product-list/${item.slug}`}
                        className="drawer-item-img"
                        onClick={() => setIsWishlistOpen(false)}
                      >
                        <img src={item.image} alt={item.name} />
                      </Link>
                      <div className="drawer-item-info">
                        <Link
                          to={`/product-list/${item.slug}`}
                          className="drawer-item-name"
                          onClick={() => setIsWishlistOpen(false)}
                        >
                          {item.shortName}
                        </Link>
                        <p className="drawer-item-meta">{item.categoryLabel}</p>
                        <p className="drawer-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                        <div className="drawer-item-controls">
                          <button
                            className="btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                            onClick={() => addToCart(item, { size: item.sizes?.[0] || 'M' })}
                          >
                            <ShoppingBag size={13} /> Move to Bag
                          </button>
                          <button
                            className="drawer-remove-btn"
                            aria-label="Remove from wishlist"
                            onClick={() => toggleWishlist(item)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
