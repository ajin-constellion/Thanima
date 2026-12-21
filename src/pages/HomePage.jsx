import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import {
  HERO_DATA,
  CATEGORIES,
  CATEGORY_DECORATIVE_IMAGE,
  IMAGE_BREAKERS,
  BRIDAL_SLIDESHOW,
  KASAVU_SLIDESHOW,
  PRODUCTS,
  REVIEWS,
} from '../data/catalog';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import Slideshow from '../components/Slideshow';
import UspSection from '../components/UspSection';
import InstagramSection from '../components/InstagramSection';
import './HomePage.css';

function ParallaxBreaker({ src, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={ref} className="vastra-breaker">
      <motion.img src={src} alt={alt} style={{ y }} className="vastra-breaker-img" loading="lazy" />
      <div className="vastra-breaker-vignette" />
    </section>
  );
}

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  const trendingTissue = PRODUCTS.filter((p) => p.category === 'tissue-mural').slice(0, 6);
  const trendingKasavu = PRODUCTS.filter((p) => p.category === 'kasavu-sarees').slice(0, 6);
  const doubledReviews = [...REVIEWS, ...REVIEWS];

  const scrollToWedding = (e) => {
    e.preventDefault();
    const el = document.getElementById('wedding-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="vastra-home">
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="vastra-hero">
        <motion.div className="vastra-hero-bg-wrap" style={{ y: heroY, opacity: heroOpacity }}>
          <img
            src={HERO_DATA.heroImage}
            alt={HERO_DATA.heroAlt}
            className="vastra-hero-bg"
          />
        </motion.div>
        <div className="vastra-hero-gradient" />

        <div className="container vastra-hero-content">
          <motion.div
            className="vastra-hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="vastra-hero-subtitle">{HERO_DATA.subtitle}</p>
            <a
              href="#wedding-collection"
              onClick={scrollToWedding}
              className="vastra-hero-cta"
            >
              <span>{HERO_DATA.ctaText}</span>
              <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.h1
            className="vastra-hero-wordmark"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            THANIMA
          </motion.h1>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="vastra-categories-section">
        <img
          src={CATEGORY_DECORATIVE_IMAGE}
          alt=""
          aria-hidden="true"
          className="vastra-categories-decor"
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <SectionHeading title="Shop by Category" />

          <div className="vastra-category-grid">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={cat.path} className="vastra-category-card">
                  <div className="vastra-category-img-wrap">
                    <img src={cat.image} alt={cat.alt} loading="lazy" />
                  </div>
                  <div className="vastra-category-body">
                    <div>
                      <h3>{cat.title}</h3>
                      <p>{cat.subtitle}</p>
                    </div>
                    <span className="vastra-category-explore">
                      Explore all <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMAGE BREAKER 1 */}
      <ParallaxBreaker src={IMAGE_BREAKERS.breaker1.src} alt={IMAGE_BREAKERS.breaker1.alt} />

      {/* 4. BRIDAL & ONAM COLLECTION (TISSUE & SILK) */}
      <section id="wedding-collection" className="vastra-collection-split">
        <div className="container">
          <SectionHeading title="Bridal & Onam Collection" />

          <div className="vastra-split-layout">
            <div className="vastra-split-slideshow">
              <div className="vastra-sticky-box">
                <Slideshow slides={BRIDAL_SLIDESHOW} />
              </div>
            </div>
            <div className="vastra-split-grid">
              {trendingTissue.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>

          <div className="vastra-section-cta-wrap">
            <Link to="/tissue-mural" className="btn-outline">
              View All Tissue &amp; Mural Sarees <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. IMAGE BREAKER 2 */}
      <ParallaxBreaker src={IMAGE_BREAKERS.breaker2.src} alt={IMAGE_BREAKERS.breaker2.alt} />

      {/* 6. HANDLOOM KASAVU EDIT */}
      <section className="vastra-collection-split">
        <div className="container">
          <SectionHeading title="Handloom Kasavu Edit" />

          <div className="vastra-split-layout is-reversed">
            <div className="vastra-split-grid">
              {trendingKasavu.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
            <div className="vastra-split-slideshow">
              <div className="vastra-sticky-box">
                <Slideshow slides={KASAVU_SLIDESHOW} />
              </div>
            </div>
          </div>

          <div className="vastra-section-cta-wrap">
            <Link to="/kasavu-sarees" className="btn-outline">
              View All Kasavu Sarees <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS TICKER */}
      <section className="vastra-reviews-section">
        <div className="container">
          <SectionHeading title="Customer Reviews" />
        </div>

        <div className="marquee-viewport">
          <div className="marquee-track animate-marquee">
            {doubledReviews.map((rev, idx) => (
              <article key={`${rev.id}-${idx}`} className="vastra-review-card">
                <div className="vastra-review-photo">
                  <img src={rev.image} alt={rev.alt} loading="lazy" />
                </div>
                <div className="vastra-review-body">
                  <div className="vastra-review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <Star key={sIdx} size={15} fill="var(--accent-copper)" color="var(--accent-copper)" />
                    ))}
                  </div>
                  <p className="vastra-review-quote">{rev.quote}</p>
                  <div className="vastra-review-author">
                    <strong>{rev.name}</strong>
                    <span>{rev.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SHOP WITH CONFIDENCE */}
      <UspSection />

      {/* 9. INSTAGRAM STORIES */}
      <InstagramSection />
    </div>
  );
}
