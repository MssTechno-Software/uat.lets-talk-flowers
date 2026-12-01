import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as bc from '../api/bigcommerce.js';
import { useStore } from './StoreContext.jsx';

// Delivery address + shipping options for the current cart, kept on the cart's BigCommerce checkout.
// BigCommerce is the source of truth: it decides which addresses are serviceable (shipping zones)
// and what each delivery option costs. Nothing about zones or fees is hard-coded here.
//
// status:
//   'not-needed'  cart has no physical items (nothing to deliver)
//   'loading'     reading the address already saved on the checkout
//   'no-address'  no delivery address yet
//   'checking'    asking BigCommerce for delivery options
//   'unavailable' BigCommerce offers no delivery option for this address
//   'choose'      options available, none selected yet
//   'ready'       an option is selected for every item -> checkout allowed

// ---------------------------------------------------------------------------------------------
// Header delivery location (StoreContext `deliveryLocation`) <-> cart delivery address.
// `source` records how the location was chosen (set by DeliveryLocationModal / the cart):
//   'postal' — shopper typed their postal code       → postal code (+ province, + city when known)
//   'area'   — shopper picked a popular area          → city + province (the area's sample postal code
//                                                       is NOT the shopper's, so it is never reused)
//   'cart'   — synced from an address confirmed in the cart → city + province + postal code
// The site's built-in default location has no `source` and is never treated as the shopper's address.

const normalize = (s) => String(s ?? '').replace(/\s+/g, '').toUpperCase();

/** Address fields a chosen delivery location provides (null if the shopper hasn't chosen one). */
export function addressFromLocation(location) {
  if (!location?.source) return null;
  const fields = { countryCode: 'CA', stateOrProvinceCode: location.province || '' };
  if (location.cityName) fields.city = location.cityName;
  if (location.source !== 'area' && location.postalCode) fields.postalCode = location.postalCode;
  return fields;
}

/** Header delivery location for an address the shopper confirmed in the cart. */
export function locationFromAddress(address, zoneLabel = '') {
  return {
    city: `${address.city} (${address.postalCode})`,
    cityName: address.city,
    province: address.stateOrProvinceCode || address.stateOrProvince || '',
    postalCode: address.postalCode,
    zoneLabel,
    source: 'cart',
  };
}

/** Whether a saved delivery address is still in the shopper's chosen delivery location. */
function addressMatchesLocation(address, location) {
  if (!location?.source || !address) return true;
  if (location.source === 'area') return !location.cityName || normalize(address.city) === normalize(location.cityName);
  return normalize(address.postalCode) === normalize(location.postalCode);
}

const toAddressInput = (a) => ({
  address1: a.address1 || '',
  address2: a.address2 || '',
  city: a.city || '',
  stateOrProvince: a.stateOrProvince || '',
  stateOrProvinceCode: a.stateOrProvinceCode || '',
  countryCode: a.countryCode,
  postalCode: a.postalCode || '',
});

/** Keeps a still-available selection; otherwise picks the only option, or BigCommerce's recommended one. */
async function withDefaultOption(checkout, preferredId) {
  const consignment = checkout?.shippingConsignments?.[0];
  const options = consignment?.availableShippingOptions ?? [];
  if (!consignment || options.length === 0) return checkout;
  const current = consignment.selectedShippingOption?.entityId;
  if (current && options.some((o) => o.entityId === current)) return checkout;
  const pick =
    options.find((o) => o.entityId === preferredId) ??
    (options.length === 1 ? options[0] : options.find((o) => o.isRecommended));
  return pick ? bc.selectCheckoutShippingOption(checkout.entityId, consignment.entityId, pick.entityId) : checkout;
}

export function useDeliveryQuote() {
  const { cart, cartId, deliveryLocation } = useStore();
  const [checkout, setCheckout] = useState(null);
  const [loading, setLoading] = useState(Boolean(cartId));
  const [quoting, setQuoting] = useState(false);
  const [error, setError] = useState('');
  const requestRef = useRef(0); // only the latest request may update state
  const quotedItemsRef = useRef(null); // cart items the current quote was made for

  const physicalItems = useMemo(
    () => (cart?.lineItems.physicalItems ?? []).map((i) => ({ lineItemEntityId: i.entityId, quantity: i.quantity })),
    [cart],
  );
  const itemsKey = physicalItems.map((i) => `${i.lineItemEntityId}:${i.quantity}`).join(',');
  const needsDelivery = physicalItems.length > 0;

  const consignment = checkout?.shippingConsignments?.[0] ?? null;
  const options = consignment?.availableShippingOptions ?? [];
  const selected = consignment?.selectedShippingOption ?? null;

  // Address (and options) already saved on this cart's checkout, e.g. from an earlier visit.
  useEffect(() => {
    quotedItemsRef.current = null;
    if (!cartId) {
      setCheckout(null);
      setLoading(false);
      return;
    }
    const req = ++requestRef.current;
    setLoading(true);
    bc.getCheckoutShipping(cartId)
      .then((co) => req === requestRef.current && setCheckout(co))
      .catch(() => req === requestRef.current && setCheckout(null))
      .finally(() => setLoading(false));
  }, [cartId]);

  const run = useCallback(async (fn) => {
    const req = ++requestRef.current;
    setQuoting(true);
    setError('');
    try {
      const result = await fn();
      if (req === requestRef.current) setCheckout(result);
      return result;
    } catch (e) {
      if (req === requestRef.current) {
        setError(e.message || 'We couldn’t check delivery for this address. Please try again.');
      }
      return null;
    } finally {
      if (req === requestRef.current) setQuoting(false);
    }
  }, []);

  /** Saves the delivery address on the checkout and loads BigCommerce's delivery options for it. */
  const quote = useCallback(
    (address) => {
      if (!cartId || !needsDelivery) return Promise.resolve(null);
      
      const input = toAddressInput(address);
      const preferredId = selected?.entityId;
      const consignmentId = consignment?.entityId ?? null;
    return run(async () => {
  let co;

  try {
    co = await bc.setCheckoutShippingAddress(
      cartId,
      consignmentId,
      input,
      physicalItems
    );
  } catch (e) {
    if (!consignmentId) throw e;

    const fresh = await bc.getCheckoutShipping(cartId);
    const freshId =
      fresh?.shippingConsignments?.[0]?.entityId ?? null;

    co = await bc.setCheckoutShippingAddress(
      cartId,
      freshId,
      input,
      physicalItems
    );
  }

  const result = await withDefaultOption(co, preferredId);

  quotedItemsRef.current = itemsKey;

  return result;
});
    },
    [cartId, needsDelivery, itemsKey, physicalItems, consignment, selected, run],
  );

  const selectOption = useCallback(
    (shippingOptionId) => {
      if (!cartId || !consignment) return Promise.resolve(null);
      return run(() => bc.selectCheckoutShippingOption(cartId, consignment.entityId, shippingOptionId));
    },
    [cartId, consignment, run],
  );

  // Cart items changed (or the page just loaded with a saved address): re-check the same address so
  // every item is covered and the costs are current.
  useEffect(() => {
    if (loading || !consignment || !needsDelivery || quotedItemsRef.current === itemsKey) return;
    quote(consignment.address);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, itemsKey, consignment?.entityId, needsDelivery]);

  const coversCart =
    !!consignment && physicalItems.every((i) => consignment.lineItemIds.includes(i.lineItemEntityId));

  // The shopper picked a different delivery location (header) after this address was saved: the
  // saved address no longer applies, so ask for the address in the new location and re-check delivery.
  const locationChanged = !!consignment && !addressMatchesLocation(consignment.address, deliveryLocation);

  let status;
  if (!needsDelivery) status = 'not-needed';
  else if (loading) status = 'loading';
  else if (quoting) status = 'checking';
  else if (!consignment || locationChanged) status = 'no-address';
  else if (options.length === 0) status = 'unavailable';
  else if (!selected) status = 'choose';
  else status = 'ready';

  return {
    status,
    needsDelivery,
    loading,
    quoting,
    error,
    address: locationChanged ? null : consignment?.address ?? null,
    locationChanged,
    options,
    selected,
    canCheckout: status === 'not-needed' || (status === 'ready' && coversCart),
    quote,
    selectOption,
  };
}
