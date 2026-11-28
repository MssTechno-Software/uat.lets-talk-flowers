
import React, { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';

import { StoreProvider } from './context/StoreContext';

import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';

import { PageLoader } from './components/common/SkeletonLoader';
import { EmptyState, ToastContainer } from './components/common/StateFeedback';

import { ProductQuickViewModal } from './components/shop/ProductQuickViewModal';
import { FlyToIconOverlay } from './components/animations/FlyToIconOverlay';

// ==========================================
// LAZY LOADED PAGES
// Preserve existing named exports
// ==========================================

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({
    default: module.HomePage,
  }))
);

const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((module) => ({
    default: module.CatalogPage,
  }))
);

const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((module) => ({
    default: module.ProductDetailPage,
  }))
);

const WeddingsEventsPage = lazy(() =>
  import('./pages/WeddingsEventsPage').then((module) => ({
    default: module.WeddingsEventsPage,
  }))
);

const SympathyPage = lazy(() =>
  import('./pages/SympathyPage').then((module) => ({
    default: module.SympathyPage,
  }))
);

const FlowerGalleryPage = lazy(() =>
  import('./pages/FlowerGalleryPage').then((module) => ({
    default: module.FlowerGalleryPage,
  }))
);

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({
    default: module.AboutPage,
  }))
);

const QuotePage = lazy(() =>
  import('./pages/QuotePage').then((module) => ({
    default: module.QuotePage,
  }))
);

const GiftCardPage = lazy(() =>
  import('./pages/GiftCardPage').then((module) => ({
    default: module.GiftCardPage,
  }))
);

const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((module) => ({
    default: module.SearchPage,
  }))
);

const CartPage = lazy(() =>
  import('./pages/CartPage').then((module) => ({
    default: module.CartPage,
  }))
);

const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((module) => ({
    default: module.WishlistPage,
  }))
);

const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((module) => ({
    default: module.AccountPage,
  }))
);

const PolicyPage = lazy(() =>
  import('./pages/PolicyPage').then((module) => ({
    default: module.PolicyPage,
  }))
);

// ==========================================
// SCROLL TO TOP
// ==========================================

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, [pathname]);

  return null;
}

// ==========================================
// NOT FOUND PAGE
// ==========================================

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

// ==========================================
// PAGE LOADING FALLBACK
// ==========================================

function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh]">
      <PageLoader />
    </div>
  );
}

// ==========================================
// MAIN APPLICATION SHELL
// ==========================================

function AppShell() {
  const [initialBoot, setInitialBoot] = useState(true);

  // Main initial loader
  useEffect(() => {
    let cancelled = false;

    const initializeApp = async () => {
      try {
        if (document.readyState !== 'complete') {
          await new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
          });
        }

        // Wait for browser rendering
        await new Promise((resolve) => {
          requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
          });
        });
      } finally {
        if (!cancelled) {
          setInitialBoot(false);
        }
      }
    };

    initializeApp();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2421]">

      {/* Initial Website Loader */}
      {initialBoot && <PageLoader />}

      <ScrollToTop />

      {/* Header */}
      <SiteHeader />

      {/* Lazy Loaded Pages */}
      <main className="flex-1">
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>

            {/* Home */}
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

            {/* Gallery */}
            <Route path="/flower-gallery" element={<FlowerGalleryPage />} />
            <Route path="/flower-gallery/:slug" element={<FlowerGalleryPage />} />

            {/* About */}
            <Route path="/about" element={<AboutPage section="about" />} />
            <Route path="/about/our-story" element={<AboutPage section="our-story" />} />
            <Route path="/about/floral-artistry" element={<AboutPage section="floral-artistry" />} />
            <Route path="/about/our-studio" element={<AboutPage section="about" />} />

            {/* Contact & Other Pages */}
            <Route path="/contact" element={<AboutPage section="contact" />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/gift-cards" element={<GiftCardPage />} />

            {/* Product Details */}
            <Route path="/product/:slug" element={<ProductDetailPage />} />

            {/* Search, Cart & Wishlist */}
            <Route path="/search" element={<SearchPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />

            {/* Account & Policies */}
            <Route path="/account" element={<AccountPage />} />
            <Route path="/policies/:slug" element={<PolicyPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />

          </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      <SiteFooter />

      {/* Global Components */}
      <ProductQuickViewModal />
      <FlyToIconOverlay />
      <ToastContainer />

    </div>
  );
}

// ==========================================
// ROOT APP
// ==========================================

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}
