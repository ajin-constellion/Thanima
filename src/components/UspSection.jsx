import { motion } from 'framer-motion';
import { Truck, Sparkles, RefreshCw, ShieldCheck } from 'lucide-react';
import { USP_FEATURES } from '../data/catalog';
import SectionHeading from './SectionHeading';
import './UspSection.css';

const ICONS = {
  truck: Truck,
  sparkles: Sparkles,
  refresh: RefreshCw,
  shield: ShieldCheck,
};

export default function UspSection() {
  return (
    <section className="vastra-usp-section">
      <div className="container">
        <SectionHeading title="Shop With Confidence" />
        <div className="vastra-usp-grid">
          {USP_FEATURES.map((feat, idx) => {
            const Icon = ICONS[feat.icon] || Sparkles;
            return (
              <motion.div
                key={feat.id}
                className="vastra-usp-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="vastra-usp-icon">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <h3 className="vastra-usp-title">{feat.title}</h3>
                <p className="vastra-usp-desc">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
