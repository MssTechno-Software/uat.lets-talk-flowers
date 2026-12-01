import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, LocateFixed, MapPin } from 'lucide-react';
import * as bc from '../../api/bigcommerce.js';
import { useStore } from '../../store/StoreContext.jsx';
import { addressFromLocation, locationFromAddress } from '../../store/useDeliveryQuote.js';
import { formatPrice } from '../../utils/format.js';
import { getCurrentPosition, reverseGeocode } from '../../utils/geolocation.js';
import { formatCanadianPostalInput, validateCanadianPostalCode } from '../../utils/postal.js';
import '../../styles/delivery.css';

// Delivery address step on the shopping bag page: GPS or manual address, postal-code validation,
// then BigCommerce's real delivery options and charges for that address.
// `delivery` comes from useDeliveryQuote() (the cart page also uses it to gate checkout).

export const DELIVERY_UNAVAILABLE_MESSAGE = "Sorry, we currently don't deliver to this location.";

const EMPTY_FORM = {
  address1: '',
  address2: '',
  city: '',
  countryCode: 'CA',
  stateOrProvinceCode: '',
  stateOrProvince: '',
  postalCode: '',
};

// Used only if the store's country list can't be loaded.
const FALLBACK_COUNTRIES = [{ code: 'CA', name: 'Canada', stateRequired: true, statesOrProvinces: [] }];

const fromAddress = (a) => ({
  ...EMPTY_FORM,
  address1: a.address1 ?? '',
  address2: a.address2 ?? '',
  city: a.city ?? '',
  countryCode: a.countryCode || 'CA',
  stateOrProvinceCode: a.stateOrProvinceCode ?? '',
  stateOrProvince: a.stateOrProvince ?? '',
  postalCode: a.postalCode ?? '',
});

/** Returns { errors, address } — `address` is the cleaned-up address when there are no errors. */
function validate(form, country) {
  const errors = {};
  const address = {
    ...form,
    address1: form.address1.trim(),
    address2: form.address2.trim(),
    city: form.city.trim(),
    stateOrProvince: form.stateOrProvince.trim(),
    postalCode: form.postalCode.trim(),
  };
  const states = country?.statesOrProvinces ?? [];

  if (!address.address1) errors.address1 = 'Enter the street address.';
  if (!address.city) errors.city = 'Enter the city.';
  if (!address.countryCode) errors.countryCode = 'Choose a country.';
  if (states.length > 0) {
    const state = states.find((s) => s.abbreviation === address.stateOrProvinceCode);
    if (!state) errors.stateOrProvinceCode = 'Choose a province or state.';
    else address.stateOrProvince = state.name;
  } else if (country?.stateRequired && !address.stateOrProvince) {
    errors.stateOrProvinceCode = 'Enter the province or state.';
  }

  if (address.countryCode === 'CA') {
    const result = validateCanadianPostalCode(address.postalCode);
    if (!result.isValid) {
      errors.postalCode = result.error;
    } else {
      address.postalCode = result.formatted;
      // The first letter of a Canadian postal code identifies the province (X covers NT and NU).
      const code = address.stateOrProvinceCode;
      const matches = !code || result.province === code || (result.formatted[0] === 'X' && ['NT', 'NU'].includes(code));
      if (!matches) errors.postalCode = `This postal code is in ${result.province}, not ${code}. Please check it.`;
    }
  } else if (address.countryCode === 'US') {
    if (!/^\d{5}(-\d{4})?$/.test(address.postalCode)) errors.postalCode = 'Enter a valid ZIP code (e.g. 10001).';
  } else if (!address.postalCode) {
    errors.postalCode = 'Enter the postal code.';
  }

  return { errors, address: Object.keys(errors).length ? null : address };
}

function Message({ kind = 'error', children }) {
  const Icon = kind === 'error' ? AlertCircle : CheckCircle2;
  return (
    <p className={`ltf-modal-msg ${kind === 'error' ? 'is-error' : 'is-valid'}`} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon size={14} />
      <span>{children}</span>
    </p>
  );
}

function Field({ label, error, id, children }) {
  return (
    <div className="dlv-field">
      <label htmlFor={id} className="dlv-label">
        {label}
      </label>
      {children}
      {error && <Message>{error}</Message>}
    </div>
  );
}

export function DeliveryCheck({ delivery }) {
  const { status, address, options, selected, quoting, error, quote, selectOption, locationChanged } = delivery;
  const { deliveryLocation, setDeliveryLocation } = useStore();
  const [prefilled, setPrefilled] = useState([]); // fields filled from the header delivery location
  const [showAll, setShowAll] = useState(false);
  const seededFor = useRef(null);
  const [countries, setCountries] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [locating, setLocating] = useState(false);
  const [gpsMessage, setGpsMessage] = useState(null); // { kind, text }

  useEffect(() => {
    let cancelled = false;
    bc.getCountries()
      .then((list) => !cancelled && setCountries(list.length ? list : FALLBACK_COUNTRIES))
      .catch(() => !cancelled && setCountries(FALLBACK_COUNTRIES));
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the form in step with the address saved on the checkout.
  useEffect(() => {
    if (address && !editing) setForm(fromAddress(address));
  }, [address, editing]);

  // No address saved yet (or the shopper picked a new location in the header): start from the
  // delivery location they already chose, so they only fill in what's still missing.
  const locationFields = addressFromLocation(deliveryLocation);
  const locationKey = locationFields ? JSON.stringify(locationFields) : null;
  useEffect(() => {
    if (address || status === 'loading' || seededFor.current === locationKey) return;
    seededFor.current = locationKey;
    const fields = addressFromLocation(deliveryLocation) ?? {};
    setForm({ ...EMPTY_FORM, ...fields });
    setPrefilled(Object.keys(fields).filter((k) => fields[k]));
    setShowAll(false);
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationKey, address, status]);

  if (status === 'not-needed') return null;

  const countryList = countries ?? FALLBACK_COUNTRIES;
  const country = countryList.find((c) => c.code === form.countryCode);
  const states = country?.statesOrProvinces ?? [];
  const showForm = editing || (!address && status !== 'loading');
  // Fields already known from the selected location are summarised instead of asked again
  // (they are still submitted and validated; "Change" reveals them, as does any error on them).
  const known = (name) => !showAll && !editing && prefilled.includes(name) && !errors[name];
  const knownRegion = [known('stateOrProvinceCode') && form.stateOrProvinceCode, known('postalCode') && form.postalCode]
    .filter(Boolean)
    .join(' ');
  const knownSummary = [known('city') && form.city, knownRegion].filter(Boolean).join(', ');

  const update = (name, value) => {
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (name === 'countryCode') {
        next.stateOrProvinceCode = '';
        next.stateOrProvince = '';
      }
      // A complete Canadian postal code tells us the province: fill it in if it's still empty.
      if (name === 'postalCode' && next.countryCode === 'CA' && !next.stateOrProvinceCode) {
        const result = validateCanadianPostalCode(value);
        if (result.isValid && result.formatted[0] !== 'X') next.stateOrProvinceCode = result.province;
      }
      return next;
    });
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const onPostalChange = (value) =>
    update('postalCode', form.countryCode === 'CA' ? formatCanadianPostalInput(value) : value.toUpperCase());

  const useMyLocation = async () => {
    setLocating(true);
    setGpsMessage(null);
    try {
      const found = await reverseGeocode(await getCurrentPosition());
      const foundCountry = countryList.find((c) => c.code === found.countryCode);
      const state = foundCountry?.statesOrProvinces.find(
        (s) => s.abbreviation === found.stateOrProvinceCode || s.name === found.stateOrProvince,
      );
      setForm({
        ...EMPTY_FORM,
        address1: found.address1,
        city: found.city,
        countryCode: foundCountry ? foundCountry.code : form.countryCode,
        stateOrProvinceCode: state?.abbreviation ?? '',
        stateOrProvince: state?.name ?? found.stateOrProvince,
        postalCode: found.countryCode === 'CA' ? formatCanadianPostalInput(found.postalCode) : found.postalCode,
      });
      setErrors({});
      setPrefilled([]); // GPS replaced the location details: show every field for checking
      setGpsMessage({
        kind: 'valid',
        text: 'We filled in your address from your location. Please check it (add your unit number if you have one), then confirm.',
      });
    } catch (e) {
      setGpsMessage({ kind: 'error', text: e.message });
    } finally {
      setLocating(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = validate(form, country);
    setErrors(result.errors);
    if (!result.address) return;
    const checkout = await quote(result.address);
    if (checkout) {
      // Keep the header's delivery location in step with the confirmed address.
      const zone = result.address.countryCode === 'CA' ? validateCanadianPostalCode(result.address.postalCode).zoneLabel : '';
      const next = locationFromAddress(result.address, zone);
      seededFor.current = JSON.stringify(addressFromLocation(next));
      setDeliveryLocation(next);
      setEditing(false);
      setGpsMessage(null);
    }
  };

  return (
    <section className="dlv-card animate-fade-up" aria-labelledby="dlv-title">
      <div className="dlv-head">
        <MapPin size={20} className="is-olive" />
        <h2 id="dlv-title" className="dlv-title">
          Delivery Address
        </h2>
      </div>

      {status === 'loading' && <p className="dlv-muted">Loading your delivery details…</p>}

      {showForm && (
        <form onSubmit={onSubmit} noValidate className="dlv-form">
          <button type="button" onClick={useMyLocation} disabled={locating || quoting} className="dlv-gps">
            <LocateFixed size={16} />
            <span>{locating ? 'Finding your location…' : 'Use my current location'}</span>
          </button>
          {gpsMessage && <Message kind={gpsMessage.kind}>{gpsMessage.text}</Message>}

          {locationChanged && (
            <p className="dlv-muted" role="status">
              You changed your delivery location, so please confirm the street address there. We’ll re-check delivery
              and charges for it.
            </p>
          )}

          {knownSummary && (
            <div className="dlv-address">
              <div>
                <p className="dlv-label">Delivering to</p>
                <p className="dlv-address-line">{knownSummary}</p>
                <p className="dlv-muted">
                  From your selected delivery location — just add the{' '}
                  {known('postalCode') ? 'street address' : 'street address and postal code'}.
                </p>
              </div>
              <button type="button" className="dlv-link" onClick={() => setShowAll(true)}>
                Change
              </button>
            </div>
          )}

          <div className="dlv-grid">
            <Field label="Street address" id="dlv-address1" error={errors.address1}>
              <input
                id="dlv-address1"
                className={`dlv-input${errors.address1 ? ' is-error' : ''}`}
                value={form.address1}
                onChange={(e) => update('address1', e.target.value)}
                autoComplete="shipping address-line1"
                placeholder="Start typing your street address..."              />
            </Field>
            <Field label="Apartment, suite, unit (optional)" id="dlv-address2">
              <input
                id="dlv-address2"
                className="dlv-input"
                value={form.address2}
                onChange={(e) => update('address2', e.target.value)}
                autoComplete="shipping address-line2"
              />
            </Field>
            {!known('city') && (
<Field label="City" id="dlv-city" error={errors.city}>
              <input
                id="dlv-city"
                className={`dlv-input${errors.city ? ' is-error' : ''}`}
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                autoComplete="shipping address-level2"
              />
            </Field>
            )}
            {!known('countryCode') && (
<Field label="Country" id="dlv-country" error={errors.countryCode}>
              <select
                id="dlv-country"
                className={`dlv-input${errors.countryCode ? ' is-error' : ''}`}
                value={form.countryCode}
                onChange={(e) => update('countryCode', e.target.value)}
                autoComplete="shipping country"
              >
                {!country && <option value="">Choose a country</option>}
                {countryList.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            )}
            {!known('stateOrProvinceCode') && (
<Field label="Province / State" id="dlv-state" error={errors.stateOrProvinceCode}>
              {states.length > 0 ? (
                <select
                  id="dlv-state"
                  className={`dlv-input${errors.stateOrProvinceCode ? ' is-error' : ''}`}
                  value={form.stateOrProvinceCode}
                  onChange={(e) => update('stateOrProvinceCode', e.target.value)}
                  autoComplete="shipping address-level1"
                >
                  <option value="">Choose…</option>
                  {states.map((s) => (
                    <option key={s.abbreviation || s.name} value={s.abbreviation}>
                      {s.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="dlv-state"
                  className={`dlv-input${errors.stateOrProvinceCode ? ' is-error' : ''}`}
                  value={form.stateOrProvince}
                  onChange={(e) => update('stateOrProvince', e.target.value)}
                  autoComplete="shipping address-level1"
                />
              )}
            </Field>
            )}
            {!known('postalCode') && (
<Field label="Postal code" id="dlv-postal" error={errors.postalCode}>
              <input
                id="dlv-postal"
                className={`dlv-input is-postal${errors.postalCode ? ' is-error' : ''}`}
                value={form.postalCode}
                onChange={(e) => onPostalChange(e.target.value)}
                maxLength={form.countryCode === 'CA' ? 7 : 12}
                autoComplete="shipping postal-code"
                placeholder={form.countryCode === 'CA' ? 'M4J 1L2' : ''}
              />
            </Field>
            )}
          </div>

          {error && <Message>{error}</Message>}

          <div className="dlv-actions">
            {address && (
              <button
                type="button"
                className="dlv-link"
                onClick={() => {
                  setEditing(false);
                  setErrors({});
                  setGpsMessage(null);
                }}
              >
                Cancel
              </button>
            )}
            <button type="submit" disabled={quoting || locating} className="ltf-modal-submit">
              {quoting ? 'Checking delivery…' : 'Confirm Address & Check Delivery'}
            </button>
          </div>
        </form>
      )}

      {!showForm && address && (
        <>
          <div className="dlv-address">
            <div>
              <p className="dlv-address-line">
                {address.address1}
                {address.address2 ? `, ${address.address2}` : ''}
              </p>
              <p className="dlv-muted">
                {[address.city, address.stateOrProvinceCode || address.stateOrProvince].filter(Boolean).join(', ')}{' '}
                {address.postalCode} · {address.countryCode}
              </p>
            </div>
            <button type="button" className="dlv-link" onClick={() => setEditing(true)} disabled={quoting}>
              Change
            </button>
          </div>

          {status === 'checking' && <p className="dlv-muted">Checking delivery options for this address…</p>}

          {status === 'unavailable' && (
            <p className="dlv-unavailable" role="alert">
              <AlertCircle size={18} />
              <span>{DELIVERY_UNAVAILABLE_MESSAGE}</span>
            </p>
          )}

          {(status === 'choose' || status === 'ready') && (
            <fieldset className="dlv-options">
              <legend className="dlv-label">Delivery options</legend>
              {options.map((o) => {
                const checked = selected?.entityId === o.entityId;
                return (
                  <label key={o.entityId} className={`dlv-option${checked ? ' is-selected' : ''}`}>
                    <input
                      type="radio"
                      name="dlv-option"
                      checked={checked}
                      disabled={quoting}
                      onChange={() => selectOption(o.entityId)}
                    />
                    <span className="dlv-option-body">
                      <span className="dlv-option-name">{o.description}</span>
                      {o.transitTime && <span className="dlv-muted">{o.transitTime}</span>}
                    </span>
                    <span className="dlv-option-cost tabular-price">
                      {o.cost.value === 0 ? 'Free' : formatPrice(o.cost.value)}
                    </span>
                  </label>
                );
              })}
              {status === 'choose' && <Message>Choose a delivery option to continue.</Message>}
            </fieldset>
          )}

          {error && <Message>{error}</Message>}
        </>
      )}
    </section>
  );
}
