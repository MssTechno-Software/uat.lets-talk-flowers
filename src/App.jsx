import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { PageLoader } from './components/common/SkeletonLoader';
import { EmptyState, ToastContainer } from './components/common/StateFeedback';
import { ProductQuickViewModal } from './components/shop/ProductQuickViewModal';
import { FlyToIconOverlay } from './components/animations/FlyToIconOverlay';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WeddingsEventsPage } from './pages/WeddingsEventsPage';
import { SympathyPage } from './pages/SympathyPage';
import { FlowerGalleryPage } from './pages/FlowerGalleryPage';
import { AboutPage } from './pages/AboutPage';
import { QuotePage } from './pages/QuotePage';
import { GiftCardPage } from './pages/GiftCardPage';
import { SearchPage } from './pages/SearchPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { AccountPage } from './pages/AccountPage';
import { PolicyPage } from './pages/PolicyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
      <EmptyState
        title="Page Not Found"
        description="The floral collection you are looking for has moved or is no longer available."
        actionLabel="Back to Home"
        actionTo="/"
      />
    </div>
  );
}

function AppShell() {
  const [initialBoot, setInitialBoot] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setInitialBoot(false), 260);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2421]">
      {initialBoot && <PageLoader />}
      <ScrollToTop />
      <SiteHeader />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Flower Shop & Seasonal Collections */}
          <Route path="/flowers" element={<CatalogPage mode="flower" />} />
          <Route path="/flowers/:slug" element={<CatalogPage mode="flower" />} />
          <Route path="/occasions" element={<CatalogPage mode="occasion" />} />
          <Route path="/occasions/:slug" element={<CatalogPage mode="occasion" />} />
          <Route path="/colours" element={<CatalogPage mode="colour" />} />
          <Route path="/colours/:slug" element={<CatalogPage mode="colour" />} />
          <Route path="/seasonal" element={<CatalogPage mode="seasonal" />} />
          <Route path="/seasonal/:slug" element={<CatalogPage mode="seasonal" />} />

          {/* Weddings & Sympathy */}
          <Route path="/weddings" element={<WeddingsEventsPage />} />
          <Route path="/weddings/:slug" element={<WeddingsEventsPage />} />
          <Route path="/sympathy" element={<SympathyPage />} />
          <Route path="/sympathy/:slug" element={<SympathyPage />} />

          {/* Gallery, About, Contact, Quote, Gift Cards */}
          <Route path="/flower-gallery" element={<FlowerGalleryPage />} />
          <Route path="/flower-gallery/:slug" element={<FlowerGalleryPage />} />
          <Route path="/about" element={<AboutPage section="about" />} />
          <Route path="/about/our-story" element={<AboutPage section="our-story" />} />
          <Route path="/about/floral-artistry" element={<AboutPage section="floral-artistry" />} />
          <Route path="/about/our-studio" element={<AboutPage section="about" />} />
          <Route path="/contact" element={<AboutPage section="contact" />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/gift-cards" element={<GiftCardPage />} />

          {/* Product Details, Search, Bag, Wishlist, Account, Policies */}
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/policies/:slug" element={<PolicyPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <SiteFooter />
      <ProductQuickViewModal />
      <FlyToIconOverlay />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}
