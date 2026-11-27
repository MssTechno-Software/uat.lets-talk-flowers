import React, { useState } from 'react';
import { MapPin, X, Check, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CANADIAN_DELIVERY_LOCATIONS, formatCad } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { formatCanadianPostalInput, validateCanadianPostalCode } from '../../utils/validators';

export function DeliveryLocationModal({ open, onClose }) {
  const { deliveryLocation, setDeliveryLocation } = useStore();
  const [postalInput, setPostalInput] = useState(deliveryLocation.postalCode || '');
  const [validation, setValidation] = useState({ isValid: false, error: '', zoneLabel: '' });

  if (!open) return null;

  const handleChange = (e) => {
    const formatted = formatCanadianPostalInput(e.target.value);
    setPostalInput(formatted);
    if (formatted.replace(/\s/g, '').length >= 6) {
      setValidation(validateCanadianPostalCode(formatted));
    } else {
      setValidation({ isValid: false, error: '', zoneLabel: '' });
    }
  };

  const handlePostalSubmit = (e) => {
    e.preventDefault();
    const result = validateCanadianPostalCode(postalInput);
    setValidation(result);
    if (!result.isValid) return;

    const prefix = result.formatted[0];
    setDeliveryLocation({
      city: prefix === 'M' ? `Toronto (${result.formatted})` : prefix === 'L' ? `GTA (${result.formatted})` : `Canada (${result.formatted})`,
      province: result.province,
      postalCode: result.formatted,
      deliveryFee: result.deliveryFee,
      zoneLabel: result.zoneLabel,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delivery-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full border border-[#EAE4D8] shadow-2xl overflow-hidden animate-fade-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F4F0E8] bg-[#FAF7F2]">
          <div className="flex items-center gap-2 text-[#5A6216]">
            <MapPin className="w-5 h-5" />
            <h2 id="delivery-modal-title" className="font-display text-2xl font-semibold text-[#1F2421]">
              Choose Delivery Location
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full text-[#646865] hover:text-[#1F2421] hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-[#646865] leading-relaxed">
            Enter a valid Canadian postal code (e.g. <strong>M4J 1L2</strong>) to confirm same-day
            Toronto &amp; GTA hand-delivery rates.
          </p>

          <form onSubmit={handlePostalSubmit} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={7}
                value={postalInput}
                onChange={handleChange}
                placeholder="M4J 1L2"
                className={`flex-1 h-11 px-4 rounded-full border text-sm font-semibold uppercase tracking-wider text-[#1F2421] transition-colors ${
                  validation.error
                    ? 'border-[#D62839] bg-[#FFF5F6]'
                    : validation.isValid
                    ? 'border-[#1F8A5B] bg-[#F3FBF7]'
                    : 'border-[#DCD8CF] focus:border-[#5A6216]'
                }`}
              />
              <button
                type="submit"
                className="px-5 h-11 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                Update
              </button>
            </div>
            {validation.error && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#D62839] px-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{validation.error}</span>
              </p>
            )}
            {validation.isValid && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#1F8A5B] px-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{validation.zoneLabel}</span>
              </p>
            )}
          </form>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7C807B] mb-2.5">
              Popular Toronto &amp; GTA Areas
            </p>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {CANADIAN_DELIVERY_LOCATIONS.map((loc) => {
                const selected = deliveryLocation.postalCode === loc.postalCode;
                return (
                  <button
                    key={loc.postalCode}
                    type="button"
                    onClick={() => {
                      setDeliveryLocation(loc);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#5A6216] bg-[#FAF7F2]'
                        : 'border-[#EAE4D8] hover:border-[#B9BFA0] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1F2421]">
                        {loc.city}, {loc.province}
                      </p>
                      <p className="text-xs text-[#646865]">
                        {loc.zoneLabel} · {loc.postalCode}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-[#5A6216] tabular-price">
                        {formatCad(loc.deliveryFee)}
                      </span>
                      {selected && <Check className="w-4 h-4 text-[#5A6216]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
