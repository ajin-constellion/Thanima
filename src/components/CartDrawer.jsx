import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Drawer.css';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <div className="drawer-title-group">
                <ShoppingBag size={20} color="var(--accent-maroon)" />
                <h3>Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</h3>
              </div>
              <button className="drawer-close" aria-label="Close bag" onClick={() => setIsCartOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="drawer-empty">
                  <ShoppingBag size={42} strokeWidth={1.2} color="var(--accent-copper)" />
                  <p>Your shopping bag is empty.</p>
                  <span>Explore our curated Kasavu, Kuthampully silk, and Kerala mural sarees.</span>
                  <Link to="/kasavu-sarees" className="btn-primary" onClick={() => setIsCartOpen(false)}>
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="drawer-items">
                  {cart.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}-${item.color}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="drawer-item"
                    >
                      <Link
                        to={`/product-list/${item.slug}`}
                        className="drawer-item-img"
                        onClick={() => setIsCartOpen(false)}
                      >
                        <img src={item.image} alt={item.name} />
                      </Link>
                      <div className="drawer-item-info">
                        <Link
                          to={`/product-list/${item.slug}`}
                          className="drawer-item-name"
                          onClick={() => setIsCartOpen(false)}
                        >
                          {item.shortName}
                        </Link>
                        <p className="drawer-item-meta">
                          Size: {item.size} · {item.color}
                        </p>
                        <p className="drawer-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                        <div className="drawer-item-controls">
                          <div className="qty-pill">
                            <button
                              aria-label="Decrease quantity"
                              onClick={() => updateCartQty(item.id, item.size, item.color, -1)}
                            >
                              <Minus size={13} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              aria-label="Increase quantity"
                              onClick={() => updateCartQty(item.id, item.size, item.color, 1)}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            className="drawer-remove-btn"
                            aria-label="Remove item"
                            onClick={() => removeFromCart(item.id, item.size, item.color)}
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

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="drawer-subtotal">
                  <span>Subtotal</span>
                  <strong>₹{cartSubtotal.toLocaleString('en-IN')}</strong>
                </div>
                <p className="drawer-note">
                  Items are saved in your browser. Complimentary shipping on festive orders.
                </p>
                <div className="drawer-actions">
                  <button
                    className="btn-primary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      alert(`Thank you for your interest in Thanima! Order summary total: ₹${cartSubtotal.toLocaleString('en-IN')}. (Demo showcase — no payment processed)`);
                      clearCart();
                      setIsCartOpen(false);
                    }}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
