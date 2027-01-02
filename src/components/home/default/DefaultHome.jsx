import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getCategoryProducts } from '../../../api/catalog.js';
import { ProductGridSkeleton } from '../../common/SkeletonLoader.jsx';
import { EmptyState, ErrorState } from '../../common/StateFeedback.jsx';
import { ProductCard } from '../../shop/ProductCard.jsx';
import { MEDIA } from '../../../data/media.js';
import { MAIN_NAV_ITEMS } from '../../../data/navigation.js';
import { useAsync } from '../../../utils/useAsync.js';
import { LiveBlooms } from './LiveBlooms.jsx';

// =====================================================
// DEFAULT (everyday) HOMEPAGE PIECES
// Soft ivory backgrounds and blush accents, with living 3D flowers (LiveBlooms) instead of seasonal decoration.
// =====================================================

/** Same API and content spacing as ChristmasBackdrop / NewYearBackdrop; a garland of fresh flowers hangs along its upper edge. */
export function DefaultBackdrop({ children, className = '', as: Tag = 'section' }) {
  return (
    <Tag className={`ltf dfb-section ${className}`}>
      <div className="dfb-glow is-a" aria-hidden="true" />
      <div className="dfb-glow is-b" aria-hidden="true" />
      <LiveBlooms scene="garland" />
      <div className="xbg-content dfb-content">{children}</div>
    </Tag>
  );
}

/** The gift card itself, in 3D: it turns with the mouse and shows its back when the banner is pointed at (decorative). */
export function GiftCard3D() {
  return (
    <div className="dgc" aria-hidden="true">
      <div className="dgc-card">
        {[1, 2, 3, 4].map((layer) => (
          <i key={layer} className="dgc-edge" style={{ '--layer': layer }} />
        ))}
        <div className="dgc-face is-front">
          <img src={MEDIA.pinkBouquet.webp} alt="" loading="lazy" decoding="async" className="dgc-photo" />
          <div className="dgc-words">
            <img src={MEDIA.logo.webp} alt="" loading="lazy" decoding="async" className="dgc-logo" />
            <span className="dgc-name">Floral Gift Card</span>
            <span className="dgc-line" />
          </div>
          <span className="dgc-light" />
        </div>
        <div className="dgc-face is-back">
          <span className="dgc-name">For someone who loves flowers</span>
          <span className="dgc-line" />
          <span className="dgc-place">803 Danforth Ave, Toronto</span>
          <span className="dgc-light" />
        </div>
      </div>
      <span className="dgc-shadow" />
    </div>
  );
}

const SHOP_ALL_COUNT = 8;

// Quick links: the existing "Flowers" menu links (live collection / store-search routes), so the
// homepage never invents categories BigCommerce does not have.
const FLOWER_LINKS = (() => {
  const menu = MAIN_NAV_ITEMS.find((item) => item.id === 'flowers');
  const links = (menu?.columns ?? []).flatMap((col) => col.links ?? []);
  const seen = new Set();
  return links.filter((l) => l.to !== '/shop-all' && !seen.has(l.to) && seen.add(l.to)).slice(0, 6);
})();

/**
 * "Shop All Flowers": the first arrangements of the live Shop All collection (the same
 * BigCommerce source and cache as the /shop-all page), shown with the shared ProductCard.
 */
export function ShopAllFlowersSection() {
  const shopAll = useAsync(() => getCategoryProducts('shop-all'), []);
  const products = shopAll.data?.products ?? [];
  const shown = products.slice(0, SHOP_ALL_COUNT);

  return (
    <section className="ltf dsa-section" aria-labelledby="dsa-title">
      <div className="home-container">
        <div className="dsa-head">
          <p className="dsa-kicker">
            <span className="dsa-kicker-line" aria-hidden="true" />
            Fresh From Our Danforth Studio
            <span className="dsa-kicker-line" aria-hidden="true" />
          </p>
          <h2 id="dsa-title" className="dsa-title">
            Shop All <em>Flowers</em>
          </h2>
          <p className="dsa-sub">
            Hand-tied bouquets, vase arrangements and seasonal stems, designed fresh every morning and delivered
            across Toronto &amp; the GTA.
          </p>
        </div>

        {FLOWER_LINKS.length > 0 && (
          <nav className="dsa-chips no-scrollbar" aria-label="Browse flowers">
            <Link to="/shop-all" className="dsa-chip is-active">All Flowers</Link>
            {FLOWER_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="dsa-chip">
                {l.label}
              </Link>
            ))}
          </nav>
        )}

        {shopAll.loading && !shopAll.data ? (
          <ProductGridSkeleton count={SHOP_ALL_COUNT} />
        ) : shopAll.error ? (
          <ErrorState onRetry={shopAll.retry} />
        ) : shown.length === 0 ? (
          <EmptyState
            title="Our flowers are being refreshed"
            description="New arrangements are added daily — please check back shortly or call the studio."
            actionLabel="Contact The Studio"
            actionTo="/contact-us"
          />
        ) : (
          <div className="home-grid dsa-grid">
            {shown.map((product, index) => (
              <ProductCard key={product.id} product={product} loading={index < 4 ? 'eager' : 'lazy'} />
            ))}
          </div>
        )}

        <div className="dsa-foot">
          <Link to="/shop-all" className="dsa-cta">
            <span>{products.length > SHOP_ALL_COUNT ? `View All ${products.length} Flowers` : 'View All Flowers'}</span>
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
