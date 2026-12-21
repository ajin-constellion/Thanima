import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

export default function ProductCard({ product, index = 0, compact = false }) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      className={`vastra-product-card ${compact ? 'is-compact' : ''}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="vastra-product-media">
        {product.isNew && <span className="vastra-product-badge">New</span>}

        <motion.button
          className={`vastra-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
        >
          <Heart size={16} fill={wishlisted ? 'var(--accent-maroon)' : 'none'} />
        </motion.button>

        <Link to={`/product-list/${product.slug}`} className="vastra-product-img-link">
          <img
            src={product.image}
            alt={product.alt}
            className="vastra-product-img primary"
            loading="lazy"
          />
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt=""
              aria-hidden="true"
              className={`vastra-product-img secondary ${hovered ? 'is-visible' : ''}`}
              loading="lazy"
            />
          )}
        </Link>

        <motion.button
          className={`vastra-quick-add ${hovered ? 'is-visible' : ''}`}
          whileTap={{ scale: 0.96 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product, { size: product.sizes?.[0] || 'M' });
          }}
        >
          <ShoppingBag size={14} /> Quick Add
        </motion.button>
      </div>

      <Link to={`/product-list/${product.slug}`} className="vastra-product-info">
        <h5 className="vastra-product-title">{product.shortName}</h5>
        {!compact && (
          <span className="vastra-product-price">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        )}
      </Link>
    </motion.article>
  );
}
