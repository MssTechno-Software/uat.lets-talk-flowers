import { MEDIA } from './media';

export function formatCad(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

/**
 * Generates 4 distinct studio perspective views of the EXACT SAME product photo
 * so Product Details NEVER displays an unrelated bouquet.
 */
export function getProductAngleViews(product) {
  const src = product.image;
  return [
    {
      id: 'front',
      label: 'Front Studio View',
      image: src,
      imgStyle: { transform: 'scale(1)', transformOrigin: 'center center' },
      thumbStyle: { transform: 'scale(1)', transformOrigin: 'center center' },
    },
    {
      id: 'closeup',
      label: 'Petal & Bloom Close-Up',
      image: src,
      imgStyle: { transform: 'scale(1.55)', transformOrigin: '50% 28%' },
      thumbStyle: { transform: 'scale(1.55)', transformOrigin: '50% 28%' },
    },
    {
      id: 'side',
      label: 'Side Foliage Angle',
      image: src,
      imgStyle: { transform: 'scale(1.38)', transformOrigin: '22% 42%' },
      thumbStyle: { transform: 'scale(1.38)', transformOrigin: '22% 42%' },
    },
    {
      id: 'vessel',
      label: 'Vase & Ribbon Detail',
      image: src,
      imgStyle: { transform: 'scale(1.45)', transformOrigin: '50% 84%' },
      thumbStyle: { transform: 'scale(1.45)', transformOrigin: '50% 84%' },
    },
  ];
}

export const GIFT_CARD_AMOUNTS = [50, 75, 100, 150, 200, 250];

export const CANADIAN_DELIVERY_LOCATIONS = [
  {
    city: 'Toronto (Danforth & Downtown)',
    province: 'ON',
    postalCode: 'M4J 1L2',
    deliveryFee: 14.95,
    zoneLabel: 'Same-Day Studio Delivery',
  },
  {
    city: 'North York',
    province: 'ON',
    postalCode: 'M2N 5N7',
    deliveryFee: 16.95,
    zoneLabel: 'Same-Day Toronto Delivery',
  },
  {
    city: 'Scarborough',
    province: 'ON',
    postalCode: 'M1P 4P5',
    deliveryFee: 16.95,
    zoneLabel: 'Same-Day Toronto Delivery',
  },
  {
    city: 'Etobicoke',
    province: 'ON',
    postalCode: 'M9A 1A1',
    deliveryFee: 16.95,
    zoneLabel: 'Same-Day Toronto Delivery',
  },
  {
    city: 'Mississauga',
    province: 'ON',
    postalCode: 'L5B 3C2',
    deliveryFee: 19.95,
    zoneLabel: 'GTA Express Delivery',
  },
  {
    city: 'Markham',
    province: 'ON',
    postalCode: 'L3R 9W3',
    deliveryFee: 19.95,
    zoneLabel: 'GTA Express Delivery',
  },
  {
    city: 'Vaughan',
    province: 'ON',
    postalCode: 'L4K 5Z5',
    deliveryFee: 19.95,
    zoneLabel: 'GTA Express Delivery',
  },
  {
    city: 'Richmond Hill',
    province: 'ON',
    postalCode: 'L4C 3B5',
    deliveryFee: 19.95,
    zoneLabel: 'GTA Express Delivery',
  },
  {
    city: 'Oakville',
    province: 'ON',
    postalCode: 'L6H 1A1',
    deliveryFee: 22.95,
    zoneLabel: 'GTA Express Delivery',
  },
  {
    city: 'Brampton',
    province: 'ON',
    postalCode: 'L6T 4E5',
    deliveryFee: 21.95,
    zoneLabel: 'GTA Express Delivery',
  },
];

export const FLOWER_CATEGORIES = [
  {
    slug: 'christmas',
    name: 'Christmas Holidays',
    description: 'Festive Canadian evergreen centerpieces, amaryllis, and poinsettia arrangements.',
    image: MEDIA.prodChristmasHolly,
    badge: 'HOLIDAY',
    customTo: '/seasonal/christmas',
  },
  {
    slug: 'summer',
    name: 'Summer Collection',
    description: 'Our signature Toronto bouquets — Girl Pinks, Blossom, Bloom Theory & Subliminal.',
    image: MEDIA.prodGirlPinks,
    badge: 'POPULAR',
    customTo: '/seasonal/summer',
  },
  {
    slug: 'roses',
    name: 'Luxury Roses',
    description: 'Long-stemmed Ecuadorian pink, blush, crimson, and pastel garden roses.',
    image: MEDIA.prodSubliminalRoses,
  },
  {
    slug: 'orchids',
    name: 'Orchids',
    description: 'Sculptural Phalaenopsis orchid planters crafted for lasting elegance.',
    image: MEDIA.catOrchidsEuphoria,
  },
  {
    slug: 'flower-bouquets',
    name: 'Hand-Tied Bouquets',
    description: 'Modern Korean-paper wrapped and satin-tied bouquets handcrafted fresh daily.',
    image: MEDIA.prodBlossomWrap,
  },
  {
    slug: 'weddings',
    name: 'Weddings & Events',
    description: 'Bridal bouquets, ceremony arches, Hindu Mandaps & Muslim Nikah florals.',
    image: MEDIA.catBridalBouquet,
    customTo: '/weddings',
  },
  {
    slug: 'flower-arrangements',
    name: 'Vase Arrangements',
    description: 'Ready-to-display glass vase and ceramic compote centerpieces.',
    image: MEDIA.prodAutumnBlossom,
  },
  {
    slug: 'lilies',
    name: 'Oriental Lilies',
    description: 'Fragrant white and blush Casablanca lilies paired with seasonal roses.',
    image: MEDIA.catLiliesWhite,
  },
  {
    slug: 'tulips',
    name: 'Fresh Tulips',
    description: 'Crisp seasonal Dutch tulips styled in pastel and vibrant palettes.',
    image: MEDIA.catTulipsFresh,
  },
  {
    slug: 'flower-baskets',
    name: 'Flower Baskets',
    description: 'Woven gift and sympathy floral baskets filled with seasonal stems.',
    image: MEDIA.catFlowerBasket,
  },
  {
    slug: 'premium-flowers',
    name: 'Signature Reserve',
    description: 'Showstopping luxury statement florals crafted by our lead Danforth florists.',
    image: MEDIA.catPremiumArrangement,
    badge: 'LUXE',
  },
  {
    slug: 'sympathy',
    name: 'Sympathy & Funerals',
    description: 'Graceful condolence vases, funeral baskets, and standing floral sprays.',
    image: MEDIA.bannerSympathyWhite,
    customTo: '/sympathy',
  },
];

export const OCCASION_CATEGORIES = [
  {
    slug: 'birthday',
    name: 'Birthday',
    description: 'Joyful pink, peach, and pastel bouquets to celebrate their special day.',
    image: MEDIA.prodBlossomWrap,
  },
  {
    slug: 'anniversary',
    name: 'Anniversary',
    description: 'Romantic velvet red and blush garden roses for unforgettable milestones.',
    image: MEDIA.prodSubliminalRoses,
  },
  {
    slug: 'christmas',
    name: 'Christmas Holidays',
    description: 'Holly, Yuletide, Warm Wishes, Santa Baby & festive evergreens.',
    image: MEDIA.prodSantaBabyChristmas,
    badge: 'PRE-ORDER',
  },
  {
    slug: 'love-and-romance',
    name: 'Love & Romance',
    description: 'Hand-tied rose and peony bouquets designed to sweep them off their feet.',
    image: MEDIA.prodGirlPinks,
  },
  {
    slug: 'congratulations',
    name: 'Congratulations',
    description: 'Vibrant celebratory blooms for promotions, new homes, and graduations.',
    image: MEDIA.prodBloomTheory,
  },
  {
    slug: 'thank-you',
    name: 'Thank You',
    description: 'Warm, appreciative bouquets and lasting orchids to say thank you.',
    image: MEDIA.catOrchidsEuphoria,
  },
  {
    slug: 'new-baby',
    name: 'New Baby',
    description: 'Soft blush pink, pastel blue, and ivory floral arrangements.',
    image: MEDIA.catTulipsFresh,
  },
  {
    slug: 'sympathy',
    name: 'Sympathy',
    description: 'Serene white lilies and roses expressing heartfelt condolence.',
    image: MEDIA.bannerSympathyWhite,
  },
];

export const COLOUR_CATEGORIES = [
  { slug: 'pink', name: 'Pink & Blush', swatchHex: '#E8739F', image: MEDIA.prodGirlPinks },
  { slug: 'red', name: 'Crimson Red', swatchHex: '#C82333', image: MEDIA.prodSubliminalRoses },
  { slug: 'white', name: 'White & Ivory', swatchHex: '#F9F6F2', image: MEDIA.catLiliesWhite },
  { slug: 'pastel', name: 'Pastel Mix', swatchHex: '#F6C6D4', image: MEDIA.prodBlossomWrap },
  { slug: 'purple', name: 'Plum & Mauve', swatchHex: '#7B3E65', image: MEDIA.prodAutumnBlossom },
  { slug: 'mixed', name: 'Vibrant Mixed', swatchHex: '#E07A5F', image: MEDIA.catMixedBouquet },
];

export const SEASONAL_COLLECTIONS = [
  {
    slug: 'christmas',
    name: 'Christmas Holidays',
    tagline: 'Festive Canadian evergreen, amaryllis & poinsettia arrangements handcrafted in Toronto.',
    image: MEDIA.heroChristmasFlorals,
  },
  {
    slug: 'summer',
    name: 'Our Summer Collection',
    tagline: 'Signature fresh bouquets crafted with roses, peonies, lilies & orchids at 803 Danforth Ave.',
    image: MEDIA.prodGirlPinks,
  },
  {
    slug: 'holidays',
    name: 'Holiday Centerpieces',
    tagline: 'Candlelit dining table centerpieces and corporate holiday floral gifts.',
    image: MEDIA.prodChristmasYuletide,
  },
];

const STANDARD_SIZES = [
  { id: 'standard', label: 'Standard', priceDelta: 0 },
  { id: 'deluxe', label: 'Deluxe (+More Stems)', priceDelta: 20 },
  { id: 'luxury', label: 'Luxury Grand', priceDelta: 45 },
];

export const PRODUCTS = [
  // ========================
  // CHRISTMAS HOLIDAYS (Exact letstalkflowers.ca Collection)
  // ========================
  {
    id: 'ltf-holly',
    slug: 'holly-christmas-arrangement',
    sku: 'LTF-XMAS-001',
    name: 'Holly',
    price: 75.0,
    image: MEDIA.prodChristmasHolly,
    shortDescription:
      'Fresh Ontario pine & cedar evergreens paired with a cream amaryllis stem, dusty-pink shimmer ornaments, frosted pinecones & silver bow.',
    description:
      'One of our signature Christmas Holidays best sellers at Let’s Talk Flowers. Holly combines fragrant Canadian pine and cedar boughs with a tall budding cream amaryllis, rose-champagne ornaments, snow-frosted pinecones, and a sheer silver organza ribbon.',
    careNotes:
      'Keep in a cool room away from direct heaters. Add fresh cool water every 2 days to help the amaryllis stem open fully over 2–3 weeks.',
    categories: ['flower-arrangements', 'christmas'],
    occasions: ['christmas', 'thank-you'],
    colours: ['pink', 'white'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Amaryllis', 'Evergreens'],
    availableSizes: STANDARD_SIZES,
    availableColours: [
      { id: 'blush-silver', label: 'Blush Pink & Silver', hex: '#D8A3AE' },
      { id: 'ruby-gold', label: 'Classic Red & Gold', hex: '#B91C1C' },
    ],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: true,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-yuletide',
    slug: 'yuletide-christmas-centerpiece',
    sku: 'LTF-XMAS-002',
    name: 'Yuletide',
    price: 85.0,
    image: MEDIA.prodChristmasYuletide,
    shortDescription:
      'Long horizontal evergreen dining centerpiece adorned with glowing ruby-red mercury glass votives, crimson winterberries & red ornaments.',
    description:
      'Designed as the showpiece of your holiday dining table or fireplace mantel, Yuletide layers aromatic Ontario cedar, fir, and white pine around luminous ruby mercury-glass votive holders and rich crimson holiday berries.',
    careNotes:
      'Mist evergreens lightly every 2–3 days and keep the floral foam hydrated so it remains vibrant throughout December.',
    categories: ['flower-arrangements', 'premium-flowers', 'christmas'],
    occasions: ['christmas', 'congratulations'],
    colours: ['red'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Evergreens', 'Winterberries'],
    availableSizes: STANDARD_SIZES,
    availableColours: [
      { id: 'ruby', label: 'Ruby Red Votives', hex: '#9E1B24' },
      { id: 'gold', label: 'Champagne Gold', hex: '#D4AF37' },
    ],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: true,
    isChristmas: true,
    isSummer: false,
    isPremium: true,
    isSympathy: false,
  },
   {
    id: 'ltf-seasons-cheer',
    slug: 'seasons-cheer-holiday-vase',
    sku: 'LTF-XMAS-004',
    name: 'Seasons Cheer',
    price: 65.0,
    image: MEDIA.prodChristmasSeasonsCheer,
    shortDescription:
      'Vibrant scarlet poinsettia blooms, tall evergreen pine & glossy red holly berries styled in a ruby-red cylinder glass vase.',
    description:
      'Bright, joyful, and unmistakably festive. Seasons Cheer showcases vivid red poinsettia petals, glistening berry branches, and fresh winter foliage inside a keepsake ruby fluted glass vessel.',
    careNotes:
      'Top up with cool water every 2 days and place away from heating vents for longest-lasting holiday colour.',
    categories: ['flower-arrangements', 'christmas'],
    occasions: ['christmas', 'congratulations'],
    colours: ['red'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Poinsettia', 'Evergreens'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'crimson', label: 'Festive Crimson', hex: '#C82333' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: true,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-warm-wishes',
    slug: 'warm-wishes-pink-poinsettia',
    sku: 'LTF-XMAS-003',
    name: 'Warm Wishes',
    price: 60.0,
    image: MEDIA.prodChristmasWarmWishes,
    shortDescription:
      'Romantic blush-pink holiday poinsettia nestled with fresh pine boughs, frosted silver pinecones & ribbon in a faceted silver boat vessel.',
    description:
      'A chic pink-hued twist on holiday gifting. Warm Wishes pairs a blooming pastel-pink poinsettia with fresh winter pine sprigs and silver accents in a modern reflective metallic boat planter.',
    careNotes:
      'Place in bright indirect light and water lightly once soil surface feels slightly dry. Avoid cold drafts.',
    categories: ['flower-arrangements', 'christmas'],
    occasions: ['christmas', 'thank-you', 'birthday'],
    colours: ['pink'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Poinsettia', 'Evergreens'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'blush-pink', label: 'Blush Pink & Silver', hex: '#F09BB6' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: true,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-santa-baby',
    slug: 'santa-baby-amaryllis-vase',
    sku: 'LTF-XMAS-005',
    name: 'Santa Baby',
    price: 80.0,
    image: MEDIA.prodSantaBabyChristmas,
    shortDescription:
      'Dramatic tall crimson amaryllis blooms, velvety red poinsettia, white spray roses & fresh Canadian pine in a ruby glass cylinder.',
    description:
      'Santa Baby makes a bold festive statement with architectural red amaryllis flowers rising above lush evergreens, snowy white spray roses, pinecones, and winterberries in a rich ruby-glass cylinder vase.',
    careNotes:
      'Refresh water every 2–3 days and keep out of direct afternoon sun to enjoy open amaryllis trumpets for up to 2 weeks.',
    categories: ['flower-arrangements', 'premium-flowers', 'christmas'],
    occasions: ['christmas', 'anniversary'],
    colours: ['red', 'white'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Amaryllis', 'Poinsettia', 'Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'ruby-white', label: 'Ruby Red & Ivory', hex: '#B91C1C' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: true,
    isChristmas: true,
    isSummer: false,
    isPremium: true,
    isSympathy: false,
  },
  {
    id: 'ltf-divine',
    slug: 'divine-christmas-arrangement',
    sku: 'LTF-XMAS-006',
    name: 'Divine',
    price: 75.0,
    image: MEDIA.prodChristmasPoinsettiaBox,
    shortDescription:
      'Luxe holiday red poinsettia, velvet roses, red berries & cedar greens styled as a rich festive gift arrangement.',
    description:
      'A classic holiday favourite crafted at our Danforth Ave boutique. Divine blends rich crimson poinsettia petals with velvet garden roses, hypericum berries, and fragrant evergreen sprigs.',
    careNotes:
      'Keep floral foam moist by adding a small amount of cool water every other day.',
    categories: ['flower-arrangements', 'roses', 'christmas'],
    occasions: ['christmas', 'thank-you'],
    colours: ['red'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Poinsettia', 'Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'crimson', label: 'Festive Crimson', hex: '#C82333' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: false,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-amaryllis-fantasy',
    slug: 'amaryllis-fantasy-holiday',
    sku: 'LTF-XMAS-007',
    name: 'Amaryllis Fantasy',
    price: 75.0,
    image: MEDIA.prodChristmasWinterBouquet,
    shortDescription:
      'Winter white amaryllis, snow-kissed roses, eucalyptus & silvery winter foliage in a crisp keepsake glass vase.',
    description:
      'Elegant and luminous for winter celebrations. Amaryllis Fantasy pairs snowy winter blooms with fragrant evergreen sprigs and delicate eucalyptus for a serene seasonal centerpiece.',
    careNotes:
      'Trim stems 1 cm at an angle and replenish fresh water every 2 days.',
    categories: ['flower-arrangements', 'christmas'],
    occasions: ['christmas', 'sympathy', 'thank-you'],
    colours: ['white'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Amaryllis', 'Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'winter-white', label: 'Winter White', hex: '#F6F4F0' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: false,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-bery-bery',
    slug: 'bery-bery-evergreen-centerpiece',
    sku: 'LTF-XMAS-008',
    name: 'Bery Bery',
    price: 75.0,
    image: MEDIA.prodChristmasCenterpiece,
    shortDescription:
      'Fragrant holiday pine & cedar loaded with ruby baubles, glossy winterberries & candlelight accents for festive homes.',
    description:
      'Overflowing with holiday texture, Bery Bery showcases glossy crimson ornaments and abundant winterberries tucked deep into freshly cut Ontario evergreen boughs.',
    careNotes:
      'Keep away from open heat vents and mist greenery every few days for lasting pine fragrance.',
    categories: ['flower-arrangements', 'christmas'],
    occasions: ['christmas'],
    colours: ['red'],
    seasons: ['christmas', 'holidays'],
    flowerTypes: ['Evergreens', 'Winterberries'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'berry-red', label: 'Berry Crimson', hex: '#A61C3C' }],
    deliveryLabel: 'Christmas Pre-Order · Same-Day GTA',
    isBestSeller: false,
    isChristmas: true,
    isSummer: false,
    isPremium: false,
    isSympathy: false,
  },

  // ========================
  // OUR SUMMER COLLECTION & SIGNATURE BOUQUETS (Exact letstalkflowers.ca)
  // ========================
  {
    id: 'ltf-girl-pinks',
    slug: 'girl-pinks-bouquet',
    sku: 'LTF-SUM-001',
    name: 'Girl Pinks',
    price: 70.0,
    image: MEDIA.prodGirlPinks,
    shortDescription:
      'Lush blush-pink ruffled peonies & carnations, velvet crimson roses, white oriental lilies & baby’s breath in a ribbon-tied glass vase.',
    description:
      'Our fan-favourite pink floral arrangement in Toronto. Girl Pinks brings together ruffled blush peonies and carnations, deep velvet red roses, crisp white lilies, and airy baby’s breath finished with a burgundy satin bow.',
    careNotes:
      'Change vase water every 2 days and remove lily pollen anthers as blooms open to extend vase life.',
    categories: ['flower-arrangements', 'roses', 'lilies', 'summer'],
    occasions: ['birthday', 'love-and-romance', 'anniversary', 'congratulations'],
    colours: ['pink', 'red', 'white'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Lilies', 'Peonies'],
    availableSizes: STANDARD_SIZES,
    availableColours: [
      { id: 'pink-crimson', label: 'Blush Pink & Crimson', hex: '#E8739F' },
      { id: 'all-pink', label: 'All Blush Pink', hex: '#F6B8CE' },
    ],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-blossom',
    slug: 'blossom-pastel-wrap-bouquet',
    sku: 'LTF-SUM-002',
    name: 'Blossom',
    price: 70.0,
    image: MEDIA.prodBlossomWrap,
    shortDescription:
      'Pastel pink, peach & butter-yellow roses with spray roses and baby’s breath wrapped in matte sky-blue Korean paper with white satin bow.',
    description:
      'Chic, joyful, and modern. Blossom pairs soft pink, warm peach, and creamy yellow roses with fluffy white baby’s breath inside couture pastel sky-blue wrapping paper finished with a crisp satin ribbon.',
    careNotes:
      'Trim stems 2 cm at a 45° angle upon arrival and place in cool water with the included floral nourishment packet.',
    categories: ['flower-bouquets', 'roses', 'summer'],
    occasions: ['birthday', 'new-baby', 'thank-you', 'congratulations'],
    colours: ['pink', 'pastel'],
    seasons: ['summer'],
    flowerTypes: ['Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [
      { id: 'sky-wrap', label: 'Pastel Sky-Blue Wrap', hex: '#A9D3EA' },
      { id: 'blush-wrap', label: 'Blush Pink Wrap', hex: '#F3B6C8' },
    ],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-bloom-theory',
    slug: 'bloom-theory-blush-bouquet',
    sku: 'LTF-SUM-003',
    name: 'Bloom Theory',
    price: 70.0,
    image: MEDIA.prodBloomTheory,
    shortDescription:
      'Blush pink roses, peach ranunculus, warm apricot spray roses & golden botanicals wrapped in couture blush-rose Korean paper.',
    description:
      'Editorial floral styling at its finest. Bloom Theory combines silky blush roses, layered peach ranunculus, fresh eucalyptus, and golden dried accents wrapped in soft rose-pink paper tied with a frayed silk ribbon.',
    careNotes:
      'Display out of direct sunlight and refresh vase water every 2 days for 7–10 days of beauty.',
    categories: ['flower-bouquets', 'roses', 'summer'],
    occasions: ['birthday', 'anniversary', 'thank-you', 'congratulations'],
    colours: ['pink', 'pastel'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Ranunculus'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'blush-peach', label: 'Blush Pink & Peach', hex: '#EFA9B6' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-autumn-blossom',
    slug: 'autumn-blossom-bouquet',
    sku: 'LTF-SUM-004',
    name: 'Autumn Blossom',
    price: 80.0,
    image: MEDIA.prodAutumnBlossom,
    shortDescription:
      'Garden pink roses, rich burgundy-plum hydrangea, crisp ivory lilies & champagne spray roses tied with a blush silk ribbon.',
    description:
      'Romantic and richly textured, Autumn Blossom contrasts velvety antique-plum hydrangea with petal-soft pink garden roses and luminous white oriental lilies.',
    careNotes:
      'Hydrangea loves hydration — mist the petals lightly and keep stems submerged in clean cool water.',
    categories: ['flower-bouquets', 'roses', 'lilies', 'summer'],
    occasions: ['anniversary', 'birthday', 'love-and-romance'],
    colours: ['pink', 'purple', 'white'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Hydrangea', 'Lilies'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'pink-plum', label: 'Blush Pink & Plum', hex: '#8F3E5D' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: true,
    isSympathy: false,
  },
  {
    id: 'ltf-subliminal',
    slug: 'subliminal-grand-rose-arrangement',
    sku: 'LTF-SUM-005',
    name: 'Subliminal',
    price: 350.0,
    image: MEDIA.prodSubliminalRoses,
    shortDescription:
      'Opulent luxury crystal vase overflowing with velvet crimson & hot-pink garden roses, blush spray roses, baby’s breath & pampas plumes.',
    description:
      'Our crown-jewel luxury arrangement for unforgettable proposals, milestone anniversaries, and VIP corporate lobbies. Subliminal unites dozens of premium Ecuadorian crimson, magenta, and blush roses with wispy cream pampas plumes in a heavy cut-crystal vase.',
    careNotes:
      'Top up crystal vase with cool water daily; pampas plumes can be dried and kept indefinitely.',
    categories: ['premium-flowers', 'roses', 'flower-arrangements', 'summer'],
    occasions: ['anniversary', 'love-and-romance', 'congratulations'],
    colours: ['red', 'pink'],
    seasons: ['summer'],
    flowerTypes: ['Roses'],
    availableSizes: [
      { id: 'standard', label: 'Grand Signature', priceDelta: 0 },
      { id: 'deluxe', label: 'Imperial Reserve', priceDelta: 90 },
    ],
    availableColours: [
      { id: 'crimson-pink', label: 'Crimson & Hot Pink', hex: '#C22563' },
      { id: 'blush-ivory', label: 'Blush & Ivory', hex: '#F3B6C8' },
    ],
    deliveryLabel: 'White-Glove Same-Day GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: true,
    isSympathy: false,
  },
  {
    id: 'ltf-euphoria-orchid',
    slug: 'euphoria-orchid-planter',
    sku: 'LTF-SUM-006',
    name: 'Euphoria Orchid',
    price: 70.0,
    image: MEDIA.catOrchidsEuphoria,
    shortDescription:
      'Graceful cascading Phalaenopsis orchid plant dressed with natural moss in a sculptural ceramic planter.',
    description:
      'Long-lasting botanical luxury handcrafted on Danforth Ave. Euphoria Orchid brings weeks of effortless serenity to Toronto homes, condos, and executive desks.',
    careNotes:
      'Place in bright indirect light and water sparingly once per week (approx. 3–4 tablespoons of room-temperature water).',
    categories: ['orchids', 'flower-arrangements', 'summer'],
    occasions: ['thank-you', 'congratulations', 'sympathy', 'birthday'],
    colours: ['white', 'pink'],
    seasons: ['summer'],
    flowerTypes: ['Orchids'],
    availableSizes: STANDARD_SIZES,
    availableColours: [
      { id: 'white', label: 'Pure White Orchid', hex: '#F9F7F4' },
      { id: 'blush', label: 'Soft Pink Orchid', hex: '#E89AB6' },
    ],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-mystic-magic',
    slug: 'mystic-magic-stone-compote',
    sku: 'LTF-SUM-007',
    name: 'Mystic Magic',
    price: 99.95,
    image: MEDIA.catPremiumArrangement,
    shortDescription:
      'Designer garden-style statement arrangement overflowing with blush roses, magenta accents, airy foliage & seasonal blooms.',
    description:
      'Richly layered and artistic, Mystic Magic showcases our florists’ signature colour harmony using lush pink and sunset-toned premium stems styled for maximum table presence.',
    careNotes:
      'Keep floral base hydrated every 2 days and place in a cool shaded area.',
    categories: ['premium-flowers', 'flower-arrangements', 'summer'],
    occasions: ['birthday', 'anniversary', 'congratulations'],
    colours: ['pink', 'mixed'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Hydrangea'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'designer-mix', label: 'Designer Rose & Sunset', hex: '#D95B8A' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: true,
    isChristmas: false,
    isSummer: true,
    isPremium: true,
    isSympathy: false,
  },
  {
    id: 'ltf-pastel-posy',
    slug: 'pastel-posy-vase',
    sku: 'LTF-SUM-008',
    name: 'Pastel Posy',
    price: 90.0,
    image: MEDIA.catTulipsFresh,
    shortDescription:
      'Charming pastel tulips, blush garden roses & delicate spring greens arranged fresh in a clear boutique glass vase.',
    description:
      'Light, airy, and uplifting. Pastel Posy captures soft morning light with crisp pastel tulips and blush blooms tied with satin ribbon.',
    careNotes:
      'Tulips continue growing gently toward light — rotate the vase daily and keep water cool.',
    categories: ['tulips', 'flower-bouquets', 'summer'],
    occasions: ['birthday', 'new-baby', 'thank-you'],
    colours: ['pink', 'pastel'],
    seasons: ['summer'],
    flowerTypes: ['Tulips', 'Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'pastel', label: 'Soft Pastel Mix', hex: '#F4B8C8' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: false,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-garden-gala',
    slug: 'garden-gala-bouquet',
    sku: 'LTF-SUM-009',
    name: 'Garden Gala',
    price: 80.0,
    image: MEDIA.catMixedBouquet,
    shortDescription:
      'Vibrant boutique hand-tied mix of lavender, rose-pink, and creamy garden blooms wrapped fresh for gifting.',
    description:
      'Bursting with cheerful petal movement, Garden Gala pairs lush pink and lavender seasonal stems in crisp white boutique wrapping.',
    careNotes: 'Recut stems every 3 days and replenish with cool water.',
    categories: ['flower-bouquets', 'summer'],
    occasions: ['birthday', 'congratulations', 'thank-you'],
    colours: ['purple', 'pink', 'mixed'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Lilies'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'lavender-rose', label: 'Lavender & Rose', hex: '#B479A8' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: false,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-morning-glory',
    slug: 'morning-glory-basket',
    sku: 'LTF-SUM-010',
    name: 'Morning Glory',
    price: 70.0,
    image: MEDIA.catFlowerBasket,
    shortDescription:
      'Abundant woven basket filled with blush roses, fresh white blooms & fragrant eucalyptus — ready to display.',
    description:
      'Warm, effortless, and gift-ready. Morning Glory arrives arranged in a natural woven basket requiring no extra vase.',
    careNotes: 'Pour 1/2 cup of cool water into the center floral foam every 2 days.',
    categories: ['flower-baskets', 'summer'],
    occasions: ['birthday', 'thank-you', 'new-baby'],
    colours: ['pink', 'mixed'],
    seasons: ['summer'],
    flowerTypes: ['Roses', 'Carnations'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'blush-garden', label: 'Blush Garden Mix', hex: '#E991B0' }],
    deliveryLabel: 'Same-Day Toronto & GTA',
    isBestSeller: false,
    isChristmas: false,
    isSummer: true,
    isPremium: false,
    isSympathy: false,
  },
  {
    id: 'ltf-graceful-sympathy',
    slug: 'peaceful-white-lily-tribute',
    sku: 'LTF-SYM-001',
    name: 'Peaceful White Lily Tribute',
    price: 99.0,
    image: MEDIA.catLiliesWhite,
    shortDescription:
      'Serene all-white Casablanca lilies, ivory roses & lush greenery crafted for heartfelt sympathy and memorial services.',
    description:
      'Thoughtfully composed by our senior florists to bring comfort and dignity. Suitable for home condolence delivery or direct Toronto funeral home placement.',
    careNotes: 'Keep in cool room temperature and replenish fresh water every 2 days.',
    categories: ['lilies', 'flower-arrangements', 'sympathy'],
    occasions: ['sympathy'],
    colours: ['white'],
    seasons: [],
    flowerTypes: ['Lilies', 'Roses'],
    availableSizes: STANDARD_SIZES,
    availableColours: [{ id: 'pure-white', label: 'Pure White & Green', hex: '#F9F8F5' }],
    deliveryLabel: 'Priority Funeral Home Delivery',
    isBestSeller: false,
    isChristmas: false,
    isSummer: false,
    isPremium: true,
    isSympathy: true,
  },
  {
    id: 'ltf-serene-spray',
    slug: 'eternal-grace-standing-spray',
    sku: 'LTF-SYM-002',
    name: 'Eternal Grace Standing Tribute',
    price: 205.0,
    image: MEDIA.bannerSympathyWhite,
    shortDescription:
      'Dignified full-easel funeral standing spray handcrafted with white roses, oriental lilies, hydrangea & soft eucalyptus.',
    description:
      'Delivered directly to Toronto and GTA funeral homes, churches, or memorial chapels with a complimentary ribbon sash and personalized sympathy card.',
    careNotes: 'Arrives freshly misted on a sturdy wire display easel ready for service.',
    categories: ['sympathy', 'premium-flowers'],
    occasions: ['sympathy'],
    colours: ['white'],
    seasons: [],
    flowerTypes: ['Roses', 'Lilies', 'Hydrangea'],
    availableSizes: [
      { id: 'standard', label: 'Standard Easel', priceDelta: 0 },
      { id: 'deluxe', label: 'Grand Memorial Spray', priceDelta: 65 },
    ],
    availableColours: [
      { id: 'white', label: 'All White', hex: '#FFFFFF' },
      { id: 'soft-blush', label: 'White & Soft Blush', hex: '#F7D4E0' },
    ],
    deliveryLabel: 'Priority Funeral Home Delivery',
    isBestSeller: false,
    isChristmas: false,
    isSummer: false,
    isPremium: true,
    isSympathy: true,
  },
];

export const WEDDING_SERVICES = [
  {
    slug: 'bridal-bouquets',
    name: 'Bridal & Bridesmaid Bouquets',
    subtitle: 'Hand-tied garden roses, peonies, orchids & silk ribbon tailored to your gown.',
    description:
      'From cascading luxury white Phalaenopsis orchids to romantic blush-pink garden rose bouquets, every bridal piece is handcrafted fresh the morning of your wedding.',
    image: MEDIA.catBridalBouquet,
    highlights: [
      'Custom consultation at our 803 Danforth Ave studio',
      'Matching groom boutonnieres & parent corsages',
      'Delivered chilled in water directly to your bridal suite',
    ],
  },
  {
    slug: 'hindu-wedding-decorations',
    name: 'Hindu Wedding Decorations',
    subtitle: 'Lush marigold, crimson rose & cascading white jasmine floral Mandaps & varmalas.',
    description:
      'Experienced in traditional and modern South Asian weddings across Toronto & the GTA — featuring opulent floral Mandap installations, fresh rose & jasmine varmala garlands, sangeet stages, and vibrant marigold-inspired palettes.',
    image: MEDIA.weddingHinduMandap,
    highlights: [
      'Custom 4-pillar & circular fresh floral Mandap designs',
      'Hand-strung fresh rose, jasmine & carnation varmalas',
      'Full venue delivery, setup & late-night teardown across the GTA',
    ],
  },
  {
    slug: 'muslim-wedding-decorations',
    name: 'Muslim Wedding Decorations',
    subtitle: 'Opulent white orchid, blush rose & candlelit gold lantern Nikah & Walima stages.',
    description:
      'Refined floral artistry for Nikah ceremonies, Mehndi nights, and grand Walima receptions — blending cascading ivory orchids, blush garden roses, and warm metallic styling.',
    image: MEDIA.weddingMuslimNikah,
    highlights: [
      'Bespoke Nikah floral partition & stage backdrops',
      'Lush reception head tables & elevated guest centerpieces',
      'Seamless coordination with Toronto & Mississauga banquet halls',
    ],
  },
  {
    slug: 'ceremony-and-reception',
    name: 'Ceremony Arches & Reception',
    subtitle: 'Statement floral arches, aisle meadows & head table runners across Toronto.',
    description:
      'Transform your ceremony space and reception ballroom with sculptural floral arches, fragrant table garlands, and floating candlelight.',
    image: MEDIA.heroWeddingEditorial,
    highlights: [
      'Repurposable ceremony arch-to-sweetheart-table florals',
      'Low lush compotes & tall crystal estate centerpieces',
      'Dedicated lead florist on-site on your wedding day',
    ],
  },
];

export const SYMPATHY_SERVICES = [
  {
    slug: 'condolence-flowers',
    name: 'Condolence Vases ($75+)',
    subtitle: 'Thoughtful white and pastel vase arrangements delivered directly to family homes.',
    image: MEDIA.catLiliesWhite,
  },
  {
    slug: 'funeral-baskets',
    name: 'Funeral Baskets ($99+)',
    subtitle: 'Graceful fireside baskets crafted with lilies, roses, and soft greenery.',
    image: MEDIA.catFlowerBasket,
  },
  {
    slug: 'standing-sprays',
    name: 'Standing Sprays ($205+)',
    subtitle: 'Full-easel tributes delivered on time to Toronto & GTA funeral homes.',
    image: MEDIA.bannerSympathyWhite,
  },
];

export const GALLERY_FLOWERS = [
  {
    slug: 'garden-roses',
    name: 'Garden Roses',
    botanicalName: 'Rosa hybrida',
    category: 'Signature Focal Bloom',
    seasonality: 'Year-round (Peak fragrance Spring–Autumn)',
    meaning: 'Deep affection, elegance, gratitude, and timeless celebration.',
    description:
      'Sourced directly from high-altitude Ecuadorian growers for unmatched petal count, velvet texture, and long vase life.',
    colourSlugs: ['pink', 'red', 'white'],
    image: MEDIA.prodGirlPinks,
    relatedProductSlugs: ['girl-pinks-bouquet', 'subliminal-grand-rose-arrangement', 'bloom-theory-blush-bouquet'],
  },
  {
    slug: 'amaryllis',
    name: 'Holiday Amaryllis',
    botanicalName: 'Hippeastrum',
    category: 'Christmas Signature',
    seasonality: 'November – January',
    meaning: 'Radiant winter warmth, festive joy, and proud beauty.',
    description:
      'Dramatic architectural winter blooms that open gradually into star-shaped velvet crimson or snow-white trumpets.',
    colourSlugs: ['red', 'white'],
    image: MEDIA.prodSantaBabyChristmas,
    relatedProductSlugs: ['holly-christmas-arrangement', 'santa-baby-amaryllis-vase', 'amaryllis-fantasy-holiday'],
  },
  {
    slug: 'phalaenopsis-orchids',
    name: 'Phalaenopsis Orchids',
    botanicalName: 'Phalaenopsis amabilis',
    category: 'Botanical Luxury',
    seasonality: 'Year-round indoor blooming',
    meaning: 'Refined beauty, serenity, abundance, and lasting grace.',
    description:
      'Known as moth orchids for their sculptural arching blooms that flourish indoors for weeks with minimal care.',
    colourSlugs: ['white', 'pink'],
    image: MEDIA.catOrchidsEuphoria,
    relatedProductSlugs: ['euphoria-orchid-planter'],
  },
  {
    slug: 'casablanca-lilies',
    name: 'Oriental Lilies',
    botanicalName: 'Lilium orientalis',
    category: 'Fragrant Classic',
    seasonality: 'Year-round',
    meaning: 'Purity, heartfelt sympathy, celebration, and renewal.',
    description:
      'Large luminous trumpet blooms prized for their intoxicating fragrance and graceful silhouette in celebratory and sympathy designs.',
    colourSlugs: ['white', 'pink'],
    image: MEDIA.prodAutumnBlossom,
    relatedProductSlugs: ['autumn-blossom-bouquet', 'peaceful-white-lily-tribute'],
  },
];
