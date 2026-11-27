import React, { useState } from 'react';
import { Gift, ShoppingBag } from 'lucide-react';
import { GIFT_CARD_AMOUNTS, formatCad } from '../data/catalog';
import { MEDIA } from '../data/media';
import { useStore } from '../context/StoreContext';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/StateFeedback';
import { BrandLogo } from '../components/common/BrandLogo';

export function GiftCardPage() {
  const { addToCart, pushToast } = useStore();
  const [amount, setAmount] = useState(100);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleAddGiftCard = (e) => {
    e.preventDefault();
    addToCart({
      productId: `ltf-gift-card-${amount}`,
      slug: 'gift-cards',
      sku: `LTF-GC-${amount}`,
      name: `Let's Talk Flowers Floral Gift Card ($${amount} CAD)`,
      image: MEDIA.prodGirlPinks,
      unitPrice: amount,
      quantity: 1,
      isGiftCard: true,
      recipientName: recipientName.trim() || undefined,
      recipientEmail: recipientEmail.trim() || undefined,
      cardMessage: message.trim() || undefined,
    });
    pushToast(`$${amount} CAD Floral Gift Card added to your bag!`);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-up">
      <SeoHead
        title="Floral Gift Cards"
        description="Give the gift of fresh flowers in Toronto with a Let's Talk Flowers CAD gift card."
      />
      <Breadcrumbs items={[{ label: 'Floral Gift Cards' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden border border-[#EAE4D8] bg-gradient-to-br from-[#4B5210] via-[#484F11] to-[#2E3409] text-white p-8 sm:p-10 aspect-[16/10] flex flex-col justify-between shadow-xl">
            <img
              src={MEDIA.prodGirlPinks}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-25"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 flex items-center justify-between">
              <BrandLogo inverted compact />
              <Gift className="w-6 h-6 text-[#EAE0B5]" />
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE0B5]">
                  Floral Gift Card
                </p>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
                  {recipientName.trim() || 'For Someone Special'}
                </p>
              </div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#EAE0B5] tabular-price shrink-0">
                {formatCad(amount)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#646865]">
            Redeemable online and in-store at 803 Danforth Ave, Toronto. Never expires.
          </p>
        </div>

        <form
          onSubmit={handleAddGiftCard}
          className="lg:col-span-6 bg-white border border-[#EAE4D8] rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_10px_28px_rgba(90,98,22,0.06)]"
        >
          <div>
            <h1 className="font-heading text-3xl font-bold text-[#1F2421]">
              Floral Gift Cards
            </h1>
            <p className="mt-1.5 text-sm text-[#646865] leading-relaxed">
              Let them pick their favourite seasonal bouquet or Christmas centerpiece in CAD.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#3C423E] mb-2.5">
              Select Amount (CAD)
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {GIFT_CARD_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`h-11 rounded-full border text-sm font-bold tabular-price transition-colors cursor-pointer ${
                    amount === val
                      ? 'border-[#5A6216] bg-[#5A6216] text-white'
                      : 'border-[#DCD8CF] bg-white text-[#1F2421] hover:border-[#5A6216]'
                  }`}
                >
                  {formatCad(val)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Emily"
                className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
                Recipient Email
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="emily@example.com"
                className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
              Personal Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a warm note..."
              className="w-full p-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_18px_rgba(90,98,22,0.22)]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add Gift Card · {formatCad(amount)}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
