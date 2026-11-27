import { MEDIA } from './media';

export const MAIN_NAV_ITEMS = [
  {
    id: 'christmas',
    label: 'Christmas Holidays',
    to: '/seasonal/christmas',
    hasDropdown: true,
    isFeaturedHoliday: true,
    featuredCard: {
      title: 'Christmas Holidays Collection',
      subtitle:
        'Pre-order Holly ($75), Yuletide ($85), Warm Wishes ($60), Santa Baby ($80) & fresh Ontario evergreens.',
      cta: 'Shop Christmas Holidays',
      to: '/seasonal/christmas',
      image: MEDIA.prodSantaBabyChristmas,
    },
    columns: [
      {
        heading: 'Christmas Best Sellers',
        links: [
          { label: 'All Christmas Holidays', to: '/seasonal/christmas', badge: 'PRE-ORDER' },
          { label: 'Holly ($75)', to: '/product/holly-christmas-arrangement' },
          { label: 'Yuletide ($85)', to: '/product/yuletide-christmas-centerpiece', badge: 'POPULAR' },
          { label: 'Warm Wishes ($60)', to: '/product/warm-wishes-pink-poinsettia' },
          { label: 'Seasons Cheer ($65)', to: '/product/seasons-cheer-holiday-vase' },
          { label: 'Santa Baby ($80)', to: '/product/santa-baby-amaryllis-vase', badge: 'NEW' },
        ],
      },
      {
        heading: 'More Holiday Picks',
        links: [
          { label: 'Divine ($75)', to: '/product/divine-christmas-arrangement' },
          { label: 'Amaryllis Fantasy ($75)', to: '/product/amaryllis-fantasy-holiday' },
          { label: 'Bery Bery ($75)', to: '/product/bery-bery-evergreen-centerpiece' },
          { label: 'Corporate Holiday Orders', to: '/quote' },
        ],
      },
    ],
  },
  {
    id: 'summer',
    label: 'Summer Collection',
    to: '/seasonal/summer',
    hasDropdown: true,
    featuredCard: {
      title: 'Our Summer Collection',
      subtitle:
        'Explore Toronto’s favourite fresh pink & pastel bouquets crafted daily at 803 Danforth Ave.',
      cta: 'Shop Summer Collection',
      to: '/seasonal/summer',
      image: MEDIA.prodGirlPinks,
    },
    columns: [
      {
        heading: 'Signature Bouquets',
        links: [
          { label: 'All Summer Collection', to: '/seasonal/summer' },
          { label: 'Girl Pinks ($70)', to: '/product/girl-pinks-bouquet', badge: 'BEST SELLER' },
          { label: 'Blossom ($70)', to: '/product/blossom-pastel-wrap-bouquet' },
          { label: 'Bloom Theory ($70)', to: '/product/bloom-theory-blush-bouquet', badge: 'NEW' },
          { label: 'Autumn Blossom ($80)', to: '/product/autumn-blossom-bouquet' },
        ],
      },
      {
        heading: 'Luxury & Vases',
        links: [
          { label: 'Subliminal Grand Roses ($350)', to: '/product/subliminal-grand-rose-arrangement', badge: 'LUXE' },
          { label: 'Mystic Magic ($99.95)', to: '/product/mystic-magic-stone-compote' },
          { label: 'Euphoria Orchid ($70)', to: '/product/euphoria-orchid-planter' },
          { label: 'Pastel Posy ($90)', to: '/product/pastel-posy-vase' },
        ],
      },
    ],
  },
  {
    id: 'flowers',
    label: 'Flowers',
    to: '/flowers',
    hasDropdown: true,
    featuredCard: {
      title: 'Fresh Daily Danforth Blooms',
      subtitle: 'Hand-tied bouquets, vase arrangements, roses, lilies, tulips & orchids in CAD.',
      cta: 'Shop All Flowers',
      to: '/flowers',
      image: MEDIA.prodBloomTheory,
    },
    columns: [
      {
        heading: 'By Style',
        links: [
          { label: 'Shop All Flowers', to: '/flowers' },
          { label: 'Hand-Tied Bouquets', to: '/flowers/flower-bouquets' },
          { label: 'Vase Arrangements', to: '/flowers/flower-arrangements' },
          { label: 'Flower Baskets', to: '/flowers/flower-baskets' },
          { label: 'Signature Reserve', to: '/flowers/premium-flowers' },
        ],
      },
      {
        heading: 'By Flower Type',
        links: [
          { label: 'Luxury Roses', to: '/flowers/roses' },
          { label: 'Orchids', to: '/flowers/orchids' },
          { label: 'Oriental Lilies', to: '/flowers/lilies' },
          { label: 'Fresh Tulips', to: '/flowers/tulips' },
        ],
      },
      {
        heading: 'By Colour',
        links: [
          { label: 'Pink & Blush Flowers', to: '/colours/pink' },
          { label: 'Crimson Red Flowers', to: '/colours/red' },
          { label: 'White & Ivory Flowers', to: '/colours/white' },
          { label: 'Pastel Mix', to: '/colours/pastel' },
        ],
      },
    ],
  },
  {
    id: 'occasions',
    label: 'Occasions',
    to: '/occasions',
    hasDropdown: true,
    featuredCard: {
      title: 'Flowers For Every Moment',
      subtitle: 'Birthday surprises, romantic anniversaries, new baby & heartfelt thank-yous.',
      cta: 'Browse Occasions',
      to: '/occasions',
      image: MEDIA.prodBlossomWrap,
    },
    columns: [
      {
        heading: 'Celebrations',
        links: [
          { label: 'Birthday', to: '/occasions/birthday' },
          { label: 'Anniversary', to: '/occasions/anniversary' },
          { label: 'Love & Romance', to: '/occasions/love-and-romance' },
          { label: 'Congratulations', to: '/occasions/congratulations' },
          { label: 'New Baby', to: '/occasions/new-baby' },
        ],
      },
      {
        heading: 'Thoughtful Gestures',
        links: [
          { label: 'Thank You', to: '/occasions/thank-you' },
          { label: 'Sympathy & Condolence', to: '/sympathy' },
          { label: 'Floral Gift Cards', to: '/gift-cards' },
        ],
      },
    ],
  },
  {
    id: 'weddings',
    label: 'Weddings',
    to: '/weddings',
    hasDropdown: true,
    featuredCard: {
      title: 'Bespoke Wedding Florals',
      subtitle: 'Bridal bouquets, Hindu Mandaps, Muslim Nikah stages & reception styling.',
      cta: 'Request Wedding Quote',
      to: '/quote',
      image: MEDIA.weddingHinduMandap,
    },
    columns: [
      {
        heading: 'Wedding Services',
        links: [
          { label: 'All Wedding Florals', to: '/weddings' },
          { label: 'Bridal & Bridesmaid Bouquets', to: '/weddings/bridal-bouquets' },
          { label: 'Hindu Wedding Decorations', to: '/weddings/hindu-wedding-decorations' },
          { label: 'Muslim Wedding Decorations', to: '/weddings/muslim-wedding-decorations' },
          { label: 'Ceremony Arches & Reception', to: '/weddings/ceremony-and-reception' },
        ],
      },
    ],
  },
  {
    id: 'sympathy',
    label: 'Sympathy',
    to: '/sympathy',
    hasDropdown: false,
  },
  {
    id: 'gallery',
    label: 'Flower Gallery',
    to: '/flower-gallery',
    hasDropdown: false,
  },
  {
    id: 'about',
    label: 'About Us',
    to: '/about',
    hasDropdown: true,
    featuredCard: {
      title: '803 Danforth Ave, Toronto',
      subtitle: 'Family-owned Toronto florist crafting fresh floral art daily.',
      cta: 'Contact & Visit Us',
      to: '/contact',
      image: MEDIA.aboutAtelierStudio,
    },
    columns: [
      {
        heading: "Let's Talk Flowers",
        links: [
          { label: 'About Us & Our Story', to: '/about/our-story' },
          { label: 'Our Floral Artistry', to: '/about/floral-artistry' },
          { label: 'Visit Our Studio', to: '/contact' },
          { label: 'Request a Custom Quote', to: '/quote' },
        ],
      },
    ],
  },
];
