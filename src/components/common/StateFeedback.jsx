import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronRight, Flower2, Heart, RefreshCw, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#646865]">
        <li>
          <Link to="/" className="hover:text-[#5A6216] transition-colors font-medium">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-[#C8C2B4]" />
            {item.to ? (
              <Link to={item.to} className="hover:text-[#5A6216] transition-colors font-medium">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#1F2421] font-semibold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center';
  return (
    <div className={`mb-7 ${isCentered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A6216] mb-1.5">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2421] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-[15px] text-[#646865] leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'No arrangements found',
  description = 'Try clearing your filters or browse our fresh seasonal flowers.',
  actionLabel = 'Browse All Flowers',
  actionTo = '/flowers',
}) {
  return (
    <div className="bg-[#FAF7F2] border border-[#EAE4D8] rounded-3xl px-6 py-14 text-center max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-full bg-white border border-[#EAE4D8] text-[#5A6216] flex items-center justify-center mx-auto mb-4 shadow-xs">
        <Flower2 className="w-6 h-6" />
      </div>
      <h2 className="font-heading text-xl font-bold text-[#1F2421]">{title}</h2>
      <p className="mt-2 text-sm text-[#646865] leading-relaxed">{description}</p>
      {actionTo && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div className="bg-[#FAF7F2] border border-[#EAE4D8] rounded-3xl px-6 py-12 text-center max-w-lg mx-auto">
      <AlertCircle className="w-10 h-10 text-[#5A6216] mx-auto mb-3" />
      <h2 className="font-heading text-xl font-bold text-[#1F2421]">Something went wrong</h2>
      <p className="mt-1.5 text-sm text-[#646865]">
        We couldn&rsquo;t load these floral arrangements right now. Please try again.
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#5A6216] hover:bg-[#484F11] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();
  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#2E3409] text-white shadow-[0_10px_28px_rgba(46,52,9,0.3)] border border-[#EAE0B5]/25 animate-fade-up"
        >
          {toast.type === 'wishlist' ? (
            <Heart className="w-4 h-4 text-[#FF6B6B] fill-current shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#EAE0B5] shrink-0" />
          )}
          <p className="text-xs sm:text-sm font-medium flex-1 leading-snug">{toast.text}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="p-1 text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
