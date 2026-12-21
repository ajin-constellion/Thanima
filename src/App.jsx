import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import ProductDetailPage from './pages/ProductDetailPage';
import PolicyPage from './pages/PolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Preloader />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/kasavu-sarees" element={<CollectionPage category="kasavu-sarees" />} />
              <Route path="/kuthampully-silk" element={<CollectionPage category="kuthampully-silk" />} />
              <Route path="/tissue-mural" element={<CollectionPage category="tissue-mural" />} />
              <Route path="/product-list/:slug" element={<ProductDetailPage />} />
              <Route path="/policies/privacy-policy" element={<PolicyPage type="privacy" />} />
              <Route path="/policies/terms-and-conditions" element={<PolicyPage type="terms" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <Toast />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
