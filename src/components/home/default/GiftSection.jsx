import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { listProducts } from '../../../api/catalog.js';
import { getCategory } from '../../../data/navigation.js';
import { useAsync } from '../../../utils/useAsync.js';
import { EmptyState, ErrorState } from '../../common/StateFeedback.jsx';
import { HorizontalProductCarousel } from '../../shop/HorizontalProductCarousel.jsx';
import { LiveBlooms } from './LiveBlooms.jsx';
import '../../../styles/gift-sections.css';

// =====================================================
// GIFT SECTIONS — "Love & Romance" and "Birthday" on the everyday homepage: the live products of those two pages,
// beside a 3D scene of their own (giftTrims.js): a heart of roses round the heading, and a birthday cake with
// presents and balloons. The words are those of the two pages (occasion/occasionConfig.js).
// =====================================================

const COUNT = 10;
const GIFTS = {
  love: {
    path: 'love-and-romance',
    kicker: 'Most Romantic',
    title: 'Romantic Bouquets & Gifts',
    text: 'Premium rose bouquets and romantic arrangements, hand-finished with ribbon and a handwritten card.',
    cta: 'Shop Romantic Flowers',
    edge: 'hearts',
    scene: 'roseheart',
  },
  birthday: {
    path: 'birthday',
    kicker: 'Most Gifted This Month',
    title: 'Shop Birthday Favourites',
    text: 'The arrangements Toronto sends most for birthdays — bright, generous and ready today.',
    cta: 'Shop Birthday Flowers',
    edge: 'bunting',
    scene: 'party',
  },
};

/** @param {{ kind: keyof typeof GIFTS }} props */
export function GiftSection({ kind }) {
  const gift = GIFTS[kind];
  const goods = useAsync(() => listProducts({ sources: getCategory(gift.path).sources }), [gift.path]);
  const products = (goods.data?.products ?? []).slice(0, COUNT);

  return (
    <section className={`ltf dgs is-${kind}`} aria-labelledby={`dgs-${kind}`}>
      <LiveBlooms scene={gift.edge} />
      <div className="dgs-row">
        <div className="dgs-lead">
          <div className="dgs-head">
            <LiveBlooms scene={gift.scene} />
            <div className="dgs-words">
              <p className="dgs-kicker">{gift.kicker}</p>
              <h2 id={`dgs-${kind}`} className="dgs-title">{gift.title}</h2>
            </div>
          </div>
          <p className="dgs-text">{gift.text}</p>
          <Link to={`/${gift.path}`} className="dgs-cta">
            <span>{gift.cta}</span>
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="dgs-goods">
          <HorizontalProductCarousel
            theme="default"
            products={products}
            isLoading={goods.loading && !goods.data}
            emptyContent={
              goods.error ? (
                <ErrorState onRetry={goods.retry} />
              ) : (
                <EmptyState title="Our flowers are being refreshed" description="New arrangements are added often. Please browse all of our fresh flowers in the meantime." actionLabel="Shop All Flowers" actionTo="/shop-all" />
              )
            }
          />
        </div>
      </div>
    </section>
  );
}
