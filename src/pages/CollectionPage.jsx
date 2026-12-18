import { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/catalog';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import UspSection from '../components/UspSection';
import InstagramSection from '../components/InstagramSection';
import './CollectionPage.css';

const COLLECTION_META = {
  'kasavu-sarees': {
    title: 'Kasavu Sarees',
    subtitle: 'Handwoven Balaramapuram and Chendamangalam Kasavu sarees with pure zari borders.',
  },
  'kuthampully-silk': {
    title: 'Kuthampully Silk Sarees',
    subtitle: 'Traditional Kuthampully handloom silk and temple-border pattu sarees for weddings and festivities.',
  },
  'tissue-mural': {
    title: 'Tissue & Mural Sarees',
    subtitle: 'Lustrous golden tissue sarees and hand-painted Kerala mural sarees for Onam and bridal celebrations.',
  },
};

export default function CollectionPage({ category }) {
  const [sortBy, setSortBy] = useState('featured');
  const meta = COLLECTION_META[category] || { title: 'Collection', subtitle: '' };

  const items = useMemo(() => {
    const filtered = PRODUCTS.filter((p) => p.category === category);
    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, sortBy]);

  return (
    <div className="vastra-collection-page">
      <section className="vastra-collection-hero">
        <div className="container">
          <SectionHeading title={meta.title} subtitle={meta.subtitle} />

          <div className="vastra-collection-toolbar">
            <span className="vastra-collection-count">{items.length} pieces</span>
            <label className="vastra-sort-label">
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="vastra-sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>

          <div className="vastra-collection-grid">
            {items.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <UspSection />
      <InstagramSection />
    </div>
  );
}
