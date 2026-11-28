import {
  FLOWER_CATEGORIES,
  OCCASION_CATEGORIES,
  COLOUR_CATEGORIES,
  SEASONAL_COLLECTIONS,
  PRODUCTS,
  WEDDING_SERVICES,
  SYMPATHY_SERVICES,
} from '../data/catalog';

const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function fetchHomepageData() {
  await delay(260);
  return {
    categories: FLOWER_CATEGORIES,
    occasions: OCCASION_CATEGORIES,
    christmasProducts: PRODUCTS.filter((p) => p.isChristmas),
    summerProducts: PRODUCTS.filter((p) => p.isSummer),
    bestSellers: PRODUCTS.filter((p) => p.isBestSeller),
    allProducts: PRODUCTS,
    weddingServices: WEDDING_SERVICES,
    sympathyServices: SYMPATHY_SERVICES,
  };
}

export async function fetchCatalogProducts({
  mode,
  slug,
  flowerType,
  colour,
  minPrice,
  maxPrice,
  sortBy,
}) {
  await delay(240);

  let list = [...PRODUCTS];

  if (mode === 'flower' && slug) {
    if (slug === 'premium-flowers') {
      list = list.filter((p) => p.isPremium);
    } else {
      list = list.filter((p) => p.categories.includes(slug));
    }
  } else if (mode === 'occasion' && slug) {
    list = list.filter((p) => p.occasions.includes(slug));
  } else if (mode === 'colour' && slug) {
    list = list.filter((p) => p.colours.includes(slug));
  } else if (mode === 'seasonal' && slug) {
    list = list.filter((p) => p.seasons.includes(slug));
  }

  if (flowerType && flowerType !== 'all') {
    list = list.filter((p) => p.flowerTypes.includes(flowerType));
  }

  if (colour && colour !== 'all') {
    list = list.filter((p) => p.colours.includes(colour));
  }

  if (typeof minPrice === 'number' && !Number.isNaN(minPrice)) {
    list = list.filter((p) => p.price >= minPrice);
  }
  if (typeof maxPrice === 'number' && !Number.isNaN(maxPrice)) {
    list = list.filter((p) => p.price <= maxPrice);
  }

   // Christmas custom product order
  if (mode === 'seasonal' && slug === 'christmas') {
    const christmasOrder = [
      'ltf-divine',
      'ltf-warm-wishes',
      'ltf-amaryllis-fantasy',
      'ltf-santa-baby',
      'ltf-yuletide',
      'ltf-seasons-cheer',
      'ltf-holly',
      'ltf-bery-bery',
    ];
    list.sort((a, b) => {
      const indexA = christmasOrder.indexOf(a.id);
      const indexB = christmasOrder.indexOf(b.id);

      return (
        (indexA === -1 ? 999 : indexA) -
        (indexB === -1 ? 999 : indexB)
      );
    });
  } else if (sortBy === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'bestselling') {
    list.sort(
      (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller)
    );
  }

  return {
    products: list,
    total: list.length,
    categories: FLOWER_CATEGORIES,
    occasions: OCCASION_CATEGORIES,
    colours: COLOUR_CATEGORIES,
    seasons: SEASONAL_COLLECTIONS,
  };
}

export async function fetchProductBySlug(slug) {
  await delay(220);
  const product = PRODUCTS.find((p) => p.slug === slug) || null;
  if (!product) {
    return { product: null, related: [] };
  }

  const related = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.isChristmas === product.isChristmas ||
        p.categories.some((c) => product.categories.includes(c)))
  ).slice(0, 4);

  return { product, related };
}

export async function searchStorefront(query) {
  await delay(220);
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    return { products: PRODUCTS, categories: FLOWER_CATEGORIES.slice(0, 6) };
  }

  const products = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.categories.some((c) => c.includes(q)) ||
      p.occasions.some((o) => o.includes(q)) ||
      p.colours.some((c) => c.includes(q)) ||
      p.flowerTypes.some((f) => f.toLowerCase().includes(q))
  );

  const categories = FLOWER_CATEGORIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.slug.includes(q)
  );

  return { products, categories };
}

export async function submitQuoteRequest(payload) {
  await delay(300);
  return {
    ok: true,
    referenceId: `LTF-Q-${Date.now().toString().slice(-5)}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}

export async function submitNewsletterSignup(email) {
  await delay(250);
  return { ok: true, email };
}
