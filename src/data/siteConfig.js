
export const BUSINESS_INFO = {
  brandName: "Let's Talk Flowers",
  website: 'https://letstalkflowers.ca',
  address: '803 Danforth Ave, Toronto, ON M4J 1L2, Canada',
  street: '803 Danforth Ave',
  city: 'Toronto',
  province: 'Ontario',
  postalCode: 'M4J 1L2',
  country: 'Canada',
  phone: '+1 (437) 247-2958',
  phoneHref: 'tel:+14372472958',
  email: 'info@letstalkflowers.ca',
  emailHref: 'mailto:info@letstalkflowers.ca',
  currency: 'CAD',
  taxRateOntario: 0.13,
  hours: [
    { days: 'Monday – Saturday', time: '9:30 AM – 7:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 5:00 PM' },
  ],
};

// =====================================================
// ORIGINAL HERO SLIDES
// Keep the original configuration as a backup.
// =====================================================

export const ORIGINAL_HERO_SLIDES = [
  {
    id: 'christmas',
    eyebrow: 'CHRISTMAS HOLIDAYS · PRE-ORDER NOW',
    heading: 'Christmas Holidays, In Bloom',
    description:
      'Handcrafted Canadian evergreen centerpieces, ruby amaryllis, and festive poinsettia arrangements delivered fresh across Toronto & the GTA.',
    cta: 'Shop Christmas Holidays',
    to: '/seasonal/christmas',
    footerNote:
      'Holly ($75) · Yuletide ($85) · Warm Wishes ($60) · Santa Baby ($80)',
  },
  {
    id: 'summer',
    eyebrow: 'OUR SUMMER COLLECTION',
    heading: 'Signature Blush & Pink Blooms',
    description:
      'Discover our most-loved Toronto bouquets — Girl Pinks, Blossom, Bloom Theory, and Subliminal luxury roses wrapped fresh on Danforth Ave.',
    cta: 'Shop Summer Collection',
    to: '/seasonal/summer',
    footerNote:
      'Same-Day Toronto & GTA Delivery · Starting at $50 CAD',
  },
  {
    id: 'birthday',
    eyebrow: 'BIRTHDAY & CELEBRATION FLORALS',
    heading: 'Birthday, Beautifully Gifted',
    description:
      'Bright pastel roses, ruffled peonies, and fragrant lilies crafted to celebrate every milestone with effortless floral elegance.',
    cta: 'Shop Birthday Flowers',
    to: '/occasions/birthday',
    footerNote:
      'Hand-Tied Daily at 803 Danforth Ave · Free Handwritten Card',
  },
  {
    id: 'weddings',
    eyebrow: 'TORONTO & GTA WEDDINGS',
    heading: 'Timeless Wedding Artistry',
    description:
      'Bespoke bridal bouquets, ceremony arches, Hindu Mandaps, and Muslim Nikah floral installations tailored to your celebration.',
    cta: 'Explore Weddings',
    to: '/weddings',
    footerNote:
      'Complimentary Consultations · Call +1 (437) 247-2958',
  },
];

// =====================================================
// NEW SEASONAL HERO SLIDES
// 3 Christmas + 2 New Year
// =====================================================

export const SEASONAL_HERO_SLIDES = [
  {
    id: 'christmas',
    image: 'heroChristmasFlorals',
    eyebrow: 'CHRISTMAS HOLIDAYS · PRE-ORDER NOW',
    heading: 'Christmas Holidays, In Bloom',
    description:
      'Handcrafted Canadian evergreen centerpieces, ruby amaryllis, and festive poinsettia arrangements delivered fresh across Toronto & the GTA.',
    cta: 'Shop Christmas Holidays',
    to: '/seasonal/christmas',
    footerNote:
      'Holly ($75) · Yuletide ($85) · Warm Wishes ($60) · Santa Baby ($80)',
  },
 {
  id: 'christmas-celebration',
  image: 'heroChristmasHandheld',
  eyebrow: 'CELEBRATE THE MAGIC OF CHRISTMAS',
  heading: 'Festive Blooms & Beautiful Moments',
  description:
    'Bring home the magic of Christmas with elegant festive bouquets, seasonal flowers and handcrafted floral arrangements.',
  cta: 'Explore Christmas Flowers',
  to: '/seasonal/christmas',
  footerNote:
    'Beautifully Handcrafted · Fresh Seasonal Florals',
},
  {
    id: 'christmas-gifting',
    image: 'heroChristmasGiftSanta',
    eyebrow: 'CHRISTMAS FLOWER GIFTS',
    heading: 'Make Christmas Bloom With Love',
    description:
      'Share the joy of the season with thoughtful floral gifts, festive centerpieces and beautiful Christmas arrangements.',
    cta: 'Shop Christmas Gifts',
    to: '/seasonal/christmas',
    footerNote:
      'Thoughtful Gifts · Beautiful Festive Arrangements',
  },
  {
    id: 'new-year',
   image: "heroNewYearBouquet",
    eyebrow: 'WELCOME THE NEW YEAR',
    heading: 'A Beautiful New Beginning',
    description:
      'Celebrate fresh beginnings with elegant flowers and beautiful floral arrangements for the year ahead.',
    cta: 'Explore New Year Flowers',
    to: '/seasonal/new-year',
    footerNote:
      'Fresh Beginnings · Elegant Floral Collections',
  },
  {
    id: 'new-year-celebration',
    image: 'heroNewYearCleanBanner',
    eyebrow: 'NEW YEAR FLORAL CELEBRATIONS',
    heading: 'Let Every New Beginning Bloom',
    description:
      'Welcome the year ahead with timeless flowers, thoughtful floral gifts and a touch of celebration.',
    cta: 'Shop New Year Collection',
    to: '/seasonal/new-year',
    footerNote:
      'Celebrate New Beginnings · Toronto & GTA Delivery',
  },
];

// =====================================================
// LEGACY ALIAS
// HeroCarousel now chooses slides through HomeThemeProvider and
// src/theme/themeConfig.js, so there is no second feature switch here.
// =====================================================

export const HERO_SLIDES = SEASONAL_HERO_SLIDES;
