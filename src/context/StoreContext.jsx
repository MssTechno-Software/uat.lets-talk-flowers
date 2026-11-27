import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CANADIAN_DELIVERY_LOCATIONS } from '../data/catalog';

const CART_KEY = 'ltf_cart_v2';
const WISHLIST_KEY = 'ltf_wishlist_v2';
const RECENT_KEY = 'ltf_recent_v2';
const LOCATION_KEY = 'ltf_location_v2';

const StoreContext = createContext(null);

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => safeRead(CART_KEY, []));
  const [wishlistIds, setWishlistIds] = useState(() => safeRead(WISHLIST_KEY, []));
  const [recentlyViewedSlugs, setRecentlyViewedSlugs] = useState(() => safeRead(RECENT_KEY, []));
  const [deliveryLocation, setDeliveryLocation] = useState(() =>
    safeRead(LOCATION_KEY, CANADIAN_DELIVERY_LOCATIONS[0])
  );
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Myntra-style fly-to-icon animation refs & queue
  const headerWishlistRef = useRef(null);
  const headerCartRef = useRef(null);
  const [flyEvents, setFlyEvents] = useState([]);
  const [wishlistBump, setWishlistBump] = useState(false);
  const [cartBump, setCartBump] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewedSlugs));
    } catch {
      // Ignore storage errors
    }
  }, [recentlyViewedSlugs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCATION_KEY, JSON.stringify(deliveryLocation));
    } catch {
      // Ignore storage errors
    }
  }, [deliveryLocation]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3000);
    },
    [dismissToast]
  );

  const removeFlyEvent = useCallback((id) => {
    setFlyEvents((prev) => prev.filter((evt) => evt.id !== id));
  }, []);

  const triggerBump = useCallback((targetType) => {
    if (targetType === 'wishlist') {
      setWishlistBump(true);
      window.setTimeout(() => setWishlistBump(false), 600);
    } else {
      setCartBump(true);
      window.setTimeout(() => setCartBump(false), 600);
    }
  }, []);

  const triggerFlyAnimation = useCallback((type, sourceEl, imageSrc = null) => {
    if (!sourceEl) {
      triggerBump(type);
      return;
    }
    const targetRef = type === 'wishlist' ? headerWishlistRef : headerCartRef;
    const targetEl = targetRef.current;
    if (!targetEl) {
      triggerBump(type);
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setFlyEvents((prev) => [
      ...prev,
      {
        id,
        type,
        imageSrc,
        startX: srcRect.left + srcRect.width / 2,
        startY: srcRect.top + srcRect.height / 2,
        endX: dstRect.left + dstRect.width / 2,
        endY: dstRect.top + dstRect.height / 2,
      },
    ]);
  }, [triggerBump]);

  const addToCart = useCallback(
    (incoming, sourceEl = null) => {
      const signature = [
        incoming.productId,
        incoming.size || 'default',
        incoming.colour || 'default',
        incoming.deliveryDate || '',
        incoming.cardMessage || '',
        incoming.recipientEmail || '',
      ].join('|');

      setCart((prev) => {
        const existing = prev.find((item) => item.cartItemId === signature);
        if (existing) {
          return prev.map((item) =>
            item.cartItemId === signature
              ? { ...item, quantity: item.quantity + incoming.quantity }
              : item
          );
        }
        return [...prev, { ...incoming, cartItemId: signature }];
      });

      triggerFlyAnimation('cart', sourceEl, incoming.image);
    },
    [triggerFlyAnimation]
  );

  const updateCartQuantity = useCallback((cartItemId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  }, []);

  const removeFromCart = useCallback((cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId, sourceEl = null) => {
      const alreadySaved = wishlistIds.includes(productId);
      if (alreadySaved) {
        setWishlistIds((prev) => prev.filter((id) => id !== productId));
        return false;
      }
      setWishlistIds((prev) => [productId, ...prev.filter((id) => id !== productId)]);
      triggerFlyAnimation('wishlist', sourceEl);
      return true;
    },
    [wishlistIds, triggerFlyAnimation]
  );

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordRecentlyViewed = useCallback((slug) => {
    setRecentlyViewedSlugs((prev) => [slug, ...prev.filter((s) => s !== slug)].slice(0, 6));
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = {
    cart,
    wishlistIds,
    recentlyViewedSlugs,
    deliveryLocation,
    setDeliveryLocation,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    cartCount,
    cartSubtotal,
    quickViewProduct,
    setQuickViewProduct,
    toasts,
    pushToast,
    dismissToast,
    headerWishlistRef,
    headerCartRef,
    flyEvents,
    removeFlyEvent,
    triggerBump,
    wishlistBump,
    cartBump,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
