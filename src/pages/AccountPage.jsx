import React, { useState } from 'react';
import { CheckCircle2, User } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/StateFeedback';

export function AccountPage() {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(
      tab === 'login'
        ? `Welcome back! Signed in as ${email}.`
        : `Account created for ${name || email}. Welcome to Let's Talk Flowers!`
    );
  };

  return (
    <div className="max-w-[540px] mx-auto px-4 sm:px-6 py-10 sm:py-14 animate-fade-up">
      <SeoHead title="Account" description="Manage your Let's Talk Flowers orders and delivery addresses." />
      <Breadcrumbs items={[{ label: 'Account' }]} />

      <div className="bg-white border border-[#EAE4D8] rounded-3xl p-7 sm:p-9 shadow-[0_12px_32px_rgba(90,98,22,0.06)] space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#F3F4EC] text-[#5A6216] flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#1F2421]">My Floral Account</h1>
            <p className="text-xs text-[#646865]">Save GTA addresses &amp; track your floral orders</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#FAF7F2] border border-[#EAE4D8]">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setSubmitted('');
            }}
            className={`py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              tab === 'login' ? 'bg-[#5A6216] text-white' : 'text-[#646865]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setSubmitted('');
            }}
            className={`py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              tab === 'register' ? 'bg-[#5A6216] text-white' : 'text-[#646865]'
            }`}
          >
            Create Account
          </button>
        </div>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4D8] flex items-center gap-2.5 text-sm font-semibold text-[#5A6216]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{submitted}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full h-11 px-4 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-4 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1F2421] mb-1.5">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full h-11 px-4 rounded-xl border border-[#DCD8CF] focus:border-[#5A6216] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
