import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { submitNewsletterSignup } from '../../services/storefrontService';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('submitting');
    await submitNewsletterSignup(email.trim());
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-12 sm:py-14 bg-[#FAF7F2] border-t border-[#EAE4D8]">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#5A6216]" />
          <span>Seasonal Releases &amp; Danforth VIP Perks</span>
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-[#4B5210]">
          Stay in Bloom With Us
        </h2>
        <p className="mt-2 text-sm text-[#646865]">
          Get early access to Christmas Holiday pre-orders, Mother&rsquo;s Day drops, and fresh
          summer bouquets.
        </p>

        {status === 'success' ? (
          <div className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white border border-[#EAE4D8] text-[#5A6216] text-sm font-semibold shadow-xs">
            <CheckCircle2 className="w-5 h-5" />
            <span>You&rsquo;re subscribed to Let&rsquo;s Talk Flowers!</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 h-12 px-5 rounded-full bg-white border border-[#DCD8CF] text-sm text-[#1F2421] placeholder:text-[#848882] focus:border-[#5A6216]"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="h-12 px-7 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-[0_6px_18px_rgba(90,98,22,0.22)]"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
        {error && <p className="mt-2.5 text-xs font-semibold text-[#D62828]">{error}</p>}
      </div>
    </section>
  );
}
