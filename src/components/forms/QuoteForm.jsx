import React, { useState } from 'react';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import { submitQuoteRequest } from '../../services/storefrontService';

export function QuoteForm({ compact = false }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding / Engagement',
    eventDate: '',
    budget: '$500 – $1,500 CAD',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setStatus('submitting');
    const res = await submitQuoteRequest(form);
    setRefId(res.referenceId);
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div className="bg-[#FAF7F2] border border-[#EAE4D8] rounded-3xl p-8 text-center space-y-3 animate-fade-up">
        <div className="w-14 h-14 rounded-full bg-white text-[#5A6216] border border-[#EAE4D8] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#5A6216]">{refId}</p>
        <h3 className="font-heading text-2xl font-bold text-[#1F2421]">
          Quote Request Received!
        </h3>
        <p className="text-sm text-[#646865] max-w-md mx-auto leading-relaxed">
          Thank you, <strong>{form.name}</strong>. Our Danforth Ave floral design team will review
          your vision and reply within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setForm((p) => ({ ...p, message: '' }));
          }}
          className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full border border-[#5A6216] text-[#5A6216] hover:bg-[#5A6216] hover:text-white text-xs font-bold transition-colors cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-[#EAE4D8] rounded-3xl shadow-[0_10px_30px_rgba(90,98,22,0.05)] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      } space-y-5`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
            Full Name <span className="text-[#D62839]">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
            Email Address <span className="text-[#D62839]">*</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Phone Number</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+1 (416) 555-0192"
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Event / Service</label>
          <select
            value={form.eventType}
            onChange={(e) => setForm((p) => ({ ...p, eventType: e.target.value }))}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] bg-white text-sm"
          >
            <option>Wedding / Engagement</option>
            <option>Hindu Wedding Mandap &amp; Garlands</option>
            <option>Muslim Nikah / Walima Decor</option>
            <option>Corporate Christmas &amp; Holiday Gifting</option>
            <option>Sympathy / Funeral Tribute</option>
            <option>Custom Bouquet Request</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Event Date</label>
          <input
            type="date"
            value={form.eventDate}
            onChange={(e) => setForm((p) => ({ ...p, eventDate: e.target.value }))}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Estimated Budget</label>
          <select
            value={form.budget}
            onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] bg-white text-sm"
          >
            <option>Under $500 CAD</option>
            <option>$500 – $1,500 CAD</option>
            <option>$1,500 – $5,000 CAD</option>
            <option>$5,000+ CAD (Full Event)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#1F2421] mb-1.5">
          Colour Palette, Venue &amp; Floral Vision
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          placeholder="Tell us about your colours (pink, ivory, crimson, gold), venue in Toronto/GTA, and favourite blooms..."
          className="w-full p-3.5 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-[#D62839] bg-[#FFF2F4] border border-[#F9C6D0] px-3.5 py-2.5 rounded-xl">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-[#646865] flex items-start gap-2">
          <Info className="w-4 h-4 text-[#5A6216] shrink-0 mt-0.5" />
          <span>Complimentary consultations available at 803 Danforth Ave, Toronto.</span>
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="h-12 px-7 bg-[#5A6216] hover:bg-[#484F11] disabled:opacity-60 text-white text-sm font-semibold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(90,98,22,0.25)]"
        >
          <Sparkles className="w-4 h-4" />
          <span>{status === 'submitting' ? 'Sending...' : 'Request Custom Quote'}</span>
        </button>
      </div>
    </form>
  );
}
