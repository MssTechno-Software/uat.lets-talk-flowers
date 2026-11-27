import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, ArrowRight, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/siteConfig';
import { submitNewsletterSignup } from '../../services/storefrontService';
import { BrandLogo } from '../common/BrandLogo';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleFooterSubscribe = async (e) => {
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
    <footer className="bg-gradient-to-b from-[#4B5210] to-[#363C0A] text-white border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        {/* Top Row: Brand & Danforth Studio Info + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm text-[#EAE6D8]/85 leading-relaxed max-w-md">
              Family-owned Toronto floral boutique crafting hand-tied bouquets, Christmas Holiday
              arrangements, bespoke wedding florals, and serene sympathy tributes daily.
            </p>
            <div className="space-y-2 pt-1 text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EAE0B5] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#EAE0B5] shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#EAE0B5] transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EAE0B5] shrink-0" />
                <a href={BUSINESS_INFO.emailHref} className="hover:text-[#EAE0B5] transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5 text-xs text-[#EAE6D8]/80">
                <Clock className="w-4 h-4 text-[#EAE0B5] shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.hours[0].days}: {BUSINESS_INFO.hours[0].time} ·{' '}
                  {BUSINESS_INFO.hours[1].days}: {BUSINESS_INFO.hours[1].time}
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-between gap-6">
            <div className="bg-white/8 border border-white/15 rounded-3xl p-6 backdrop-blur-xs">
              <h3 className="font-heading text-xl font-bold text-white">
                Join Our Floral Notes List
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#EAE6D8]/85">
                Receive seasonal Christmas &amp; Summer collection launches and VIP Danforth Ave
                offers.
              </p>
              {status === 'success' ? (
                <div className="mt-4 flex items-center gap-2 text-sm text-[#EAE0B5] font-medium">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Thank you for subscribing to Let&rsquo;s Talk Flowers!</span>
                </div>
              ) : (
                <form onSubmit={handleFooterSubscribe} className="mt-4 flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="flex-1 h-11 px-4 rounded-full bg-white/12 border border-white/25 text-sm text-white placeholder:text-white/60 focus:border-[#EAE0B5]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="h-11 px-6 bg-[#EAE0B5] hover:bg-white text-[#2E3409] text-sm font-bold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-md"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              {error && <p className="mt-2 text-xs text-[#FFD4D4]">{error}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href="https://letstalkflowers.ca/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white/90 hover:text-[#4B5210] hover:bg-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://letstalkflowers.ca/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white/90 hover:text-[#4B5210] hover:bg-white transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <span className="text-xs text-[#EAE0B5] font-medium ml-1">
                  Follow &amp; Tag @letstalkflowers.ca
                </span>
              </div>
              <Link
                to="/seasonal/christmas"
                className="text-xs font-bold text-[#EAE0B5] hover:text-white transition-colors"
              >
                Shop Christmas Holidays →
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Clean Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-white/12 text-sm">
          <div>
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE0B5] mb-4">
              Shop Flowers
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li><Link to="/seasonal/christmas" className="hover:text-white transition-colors">Christmas Holidays</Link></li>
              <li><Link to="/seasonal/summer" className="hover:text-white transition-colors">Our Summer Collection</Link></li>
              <li><Link to="/flowers" className="hover:text-white transition-colors">All Flowers</Link></li>
              <li><Link to="/flowers/roses" className="hover:text-white transition-colors">Luxury Roses</Link></li>
              <li><Link to="/flowers/orchids" className="hover:text-white transition-colors">Orchids</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE0B5] mb-4">
              Events &amp; Sympathy
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li><Link to="/weddings" className="hover:text-white transition-colors">Weddings &amp; Events</Link></li>
              <li><Link to="/weddings/hindu-wedding-decorations" className="hover:text-white transition-colors">Hindu Wedding Florals</Link></li>
              <li><Link to="/weddings/muslim-wedding-decorations" className="hover:text-white transition-colors">Muslim Wedding Florals</Link></li>
              <li><Link to="/sympathy" className="hover:text-white transition-colors">Sympathy &amp; Funerals</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Personalized Quote</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE0B5] mb-4">
              Our Boutique
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li><Link to="/about/our-story" className="hover:text-white transition-colors">About Us &amp; Story</Link></li>
              <li><Link to="/flower-gallery" className="hover:text-white transition-colors">Flower Gallery</Link></li>
              <li><Link to="/gift-cards" className="hover:text-white transition-colors">Floral Gift Cards</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact &amp; Visit Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE0B5] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li><Link to="/policies/delivery-information" className="hover:text-white transition-colors">Delivery Price &amp; Time</Link></li>
              <li><Link to="/policies/returns-policy" className="hover:text-white transition-colors">Delivery &amp; Return Policy</Link></li>
              <li><Link to="/policies/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/policies/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>© {new Date().getFullYear()} Let&rsquo;s Talk Flowers · Toronto, Ontario, Canada. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {['Visa', 'Mastercard', 'Amex', 'Interac', 'Apple Pay'].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 rounded-md bg-white/12 text-[11px] font-semibold text-white/90"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
