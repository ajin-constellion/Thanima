import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ChevronDown,
  Ruler,
  CheckCircle2,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import UspSection from '../components/UspSection';
import InstagramSection from '../components/InstagramSection';
import './ProductDetailPage.css';

const ACCORDIONS = [
  {
    id: 'shipping',
    title: 'Shipping & Delivery',
    content:
      'Orders are packed with care and shipped within 2 to 3 working days. You will receive a tracking link by email as soon as your order is on its way.',
  },
  {
    id: 'returns',
    title: 'Easy Returns & Exchanges',
    content:
      'Not the right fit? Request a return or exchange within 7 days of delivery. Items must be unworn, unwashed and in their original packaging.',
  },
  {
    id: 'care',
    title: 'Handloom & Kasavu Care',
    content:
      'Our Kasavu, Kuthampully silk, and tissue sarees are woven on traditional Kerala handlooms. Dry clean zari and tissue sarees, and store folded in a breathable muslin cloth away from direct sunlight.',
  },
];

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const { addToCart, toggleWishlist, isWishlisted, setIsCartOpen } = useStore();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('shipping');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setSelectedImage(product.image);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!sizeGuideOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeGuideOpen]);

  const wishlisted = isWishlisted(product.id);
  const gallery = [product.image, product.hoverImage].filter(Boolean);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="vastra-pdp-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="vastra-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <Link to={`/${product.category}`}>{product.categoryLabel}</Link>
          <span>&gt;</span>
          <span className="current">{product.name}</span>
        </nav>

        <div className="vastra-pdp-grid">
          {/* Gallery */}
          <div className="vastra-pdp-gallery">
            <div className="vastra-pdp-main-img">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={selectedImage}
                  alt={product.alt}
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
            </div>
            {gallery.length > 1 && (
              <div className="vastra-pdp-thumbs">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    className={`vastra-pdp-thumb ${selectedImage === imgUrl ? 'is-active' : ''}`}
                    onClick={() => setSelectedImage(imgUrl)}
                  >
                    <img src={imgUrl} alt={`${product.shortName} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="vastra-pdp-info">
            {product.isNew && <span className="vastra-pdp-badge">New</span>}
            <h1 className="vastra-pdp-title">{product.name}</h1>
            <p className="vastra-pdp-price">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="vastra-pdp-desc">{product.description}</p>

            {/* Color Selector */}
            <div className="vastra-pdp-group">
              <div className="vastra-pdp-label">
                <span>Select Color:</span>
                <strong>{selectedColor.name}</strong>
              </div>
              <div className="vastra-color-swatches">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    aria-label={c.name}
                    className={`vastra-swatch ${selectedColor.name === c.name ? 'is-selected' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setSelectedColor(c)}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="vastra-pdp-group">
              <div className="vastra-pdp-label-row">
                <div className="vastra-pdp-label">
                  <span>Select Size:</span>
                  <strong>{selectedSize}</strong>
                </div>
                <button
                  className="vastra-size-guide-btn"
                  onClick={() => setSizeGuideOpen(true)}
                >
                  <Ruler size={14} /> Size guide
                </button>
              </div>
              <div className="vastra-size-pills">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    className={`vastra-size-pill ${selectedSize === sz ? 'is-selected' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="vastra-pdp-group">
              <span className="vastra-pdp-label">Quantity</span>
              <div className="vastra-pdp-qty">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={15} />
                </button>
                <span>{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="vastra-pdp-actions">
              <button
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={() =>
                  addToCart(product, {
                    size: selectedSize,
                    color: selectedColor.name,
                    quantity,
                  })
                }
              >
                <ShoppingBag size={17} /> Add to Cart
              </button>
              <button
                className="btn-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(product, {
                    size: selectedSize,
                    color: selectedColor.name,
                    quantity,
                  });
                  setIsCartOpen(true);
                }}
              >
                Buy Now
              </button>
            </div>

            <div className="vastra-pdp-subactions">
              <button
                className="vastra-pdp-wishlist-link"
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={16} fill={wishlisted ? 'var(--accent-maroon)' : 'none'} />
                <span>{wishlisted ? 'Saved in wishlist' : 'Add to wishlist'}</span>
              </button>
              <span className="vastra-pdp-stock">
                <CheckCircle2 size={15} /> In stock
              </span>
            </div>

            {/* Accordions */}
            <div className="vastra-accordions">
              {ACCORDIONS.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="vastra-accordion-item">
                    <button
                      className="vastra-accordion-trigger"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        size={17}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="vastra-accordion-content">{acc.content}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="vastra-related-section">
            <h2 className="vastra-related-title">You May Also Like</h2>
            <div className="vastra-related-grid">
              {related.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            className="vastra-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-guide-title"
              className="vastra-modal"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="vastra-modal-head">
                <h3 id="size-guide-title">Thanima Drape &amp; Blouse Guide</h3>
                <button aria-label="Close size guide" onClick={() => setSizeGuideOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <table className="vastra-size-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Bust</th>
                    <th>Waist</th>
                    <th>Hip</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>S</td><td>34&quot;</td><td>28&quot;</td><td>37&quot;</td></tr>
                  <tr><td>M</td><td>36&quot;</td><td>30&quot;</td><td>39&quot;</td></tr>
                  <tr><td>L</td><td>38&quot;</td><td>32&quot;</td><td>41&quot;</td></tr>
                  <tr><td>XL</td><td>40&quot;</td><td>34&quot;</td><td>43&quot;</td></tr>
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <UspSection />
      <InstagramSection />
    </div>
  );
}
