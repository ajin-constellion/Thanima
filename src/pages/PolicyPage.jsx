import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import UspSection from '../components/UspSection';
import InstagramSection from '../components/InstagramSection';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'Thanima (“we”, “us”, “our”) respects your privacy. This policy explains what information we collect when you visit our website, how we use it, and the choices you have.',
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: [
          'Information you give us. If you contact us by email or phone, we receive your name, contact details and anything you tell us in your message. We use this only to reply to you.',
          'Information saved in your browser. Our cart and wishlist work by storing the items you choose in your own browser (local storage). This information stays on your device. We do not receive it, and you can remove it at any time by clearing your browser’s site data.',
        ],
      },
      {
        heading: 'How we use your information',
        paragraphs: [
          'To show you our products and run the website, remember your cart and wishlist while you browse, reply to your questions and requests, and keep the site secure.',
        ],
      },
      {
        heading: 'Orders and payments',
        paragraphs: [
          'This website currently shows our collection and does not take payments or store payment details.',
        ],
      },
      {
        heading: 'Contact us',
        paragraphs: [
          'If you have questions about this policy or your information, contact us at hello@thanima.in.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro:
      'Welcome to Thanima. By visiting or using this website, you agree to these Terms and Conditions. If you do not agree, please do not use the website.',
    sections: [
      {
        heading: 'Products and descriptions',
        paragraphs: [
          'We try to describe and photograph our Kerala Kasavu, Kuthampully silk and tissue sarees as accurately as we can. Because each saree is handwoven, subtle variations in weave texture and zari tone are natural hallmarks of craftsmanship.',
        ],
      },
      {
        heading: 'Prices',
        paragraphs: ['All prices are shown in Indian Rupees (₹). We may change prices at any time.'],
      },
      {
        heading: 'Shipping and delivery',
        paragraphs: [
          'We aim to dispatch orders within 2 to 3 working days. Delivery times depend on your location and the courier.',
        ],
      },
      {
        heading: 'Returns, exchanges and refunds',
        paragraphs: [
          'If a product is not right for you, you may request a return or exchange within 7 days of delivery. Items must be unworn, unwashed, undamaged and in their original packaging, with all tags attached.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: [
          'These terms are governed by the laws of India, and any dispute will be subject to the courts of India.',
        ],
      },
    ],
  },
};

export default function PolicyPage({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <div style={{ paddingTop: '112px' }}>
      <section style={{ paddingBottom: 'var(--section-pad-y)' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <SectionHeading title={policy.title} subtitle={policy.intro} />

          <div
            style={{
              backgroundColor: 'var(--surface-white)',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(24px, 4vw, 44px)',
              border: '1px solid rgba(92, 41, 19, 0.08)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {policy.sections.map((sec) => (
              <div key={sec.heading}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    color: 'var(--accent-maroon)',
                    marginBottom: '8px',
                  }}
                >
                  {sec.heading}
                </h3>
                {sec.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: '0.94rem',
                      lineHeight: 1.65,
                      color: 'var(--text-muted)',
                      marginBottom: '6px',
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div style={{ paddingTop: '12px' }}>
              <Link to="/" className="btn-outline">
                <ArrowLeft size={16} /> Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <UspSection />
      <InstagramSection />
    </div>
  );
}
