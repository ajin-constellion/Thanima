import { Instagram } from 'lucide-react';
import { INSTAGRAM_STORIES } from '../data/catalog';
import SectionHeading from './SectionHeading';
import './InstagramSection.css';

export default function InstagramSection() {
  const doubled = [...INSTAGRAM_STORIES, ...INSTAGRAM_STORIES];

  return (
    <section className="vastra-ig-section">
      <div className="container">
        <SectionHeading title="Follow us on Instagram" />
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track animate-marquee-slow">
          {doubled.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="vastra-ig-card"
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div className="vastra-ig-overlay">
                <div className="vastra-ig-icon">
                  <Instagram size={22} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
