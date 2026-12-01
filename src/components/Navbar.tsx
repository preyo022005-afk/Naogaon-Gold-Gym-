import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { GYM_INFO, getWhatsAppUrl } from '../data/gymData';

const NAV_LINKS = [
  { label: 'Facilities', href: '#facilities' },
  { label: 'About', href: '#about' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#0B0B0B]/90 via-[#0B0B0B]/40 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[76px] max-w-[1380px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-12">
          {/* Left: Original Unchanged Naogaon Gold Gym Logo + Wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-[#E85046] focus-visible:outline-offset-4"
          >
            <img
              src={GYM_INFO.logoSrc}
              alt="Naogaon Gold Gym Logo"
              referrerPolicy="no-referrer"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover shrink-0"
            />
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase whitespace-nowrap">
              Naogaon Gold Gym
            </span>
          </a>

          {/* Center: Clean Horizontal Desktop Nav Links matching Reference */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#A1A1AA]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F5F5F5] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E85046] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#E85046] focus-visible:outline-offset-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Reference Phone Action on Desktop + Menu Button on Mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={GYM_INFO.phoneHref}
              className="hidden lg:inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#E85046] focus-visible:outline-offset-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-[#E85046] transition-colors group-hover:border-[#E85046]/60">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight text-left">
                <span className="font-editorial text-[9px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase">
                  Call Us
                </span>
                <span className="font-editorial text-xs font-semibold text-[#F5F5F5] tabular-nums tracking-wide group-hover:text-[#E85046] transition-colors">
                  {GYM_INFO.phoneDisplay}
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F5F5] hover:border-[#E85046] hover:text-[#E85046] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0B0B] px-5 pt-20 pb-8 lg:hidden overflow-y-auto"
        >
          <nav className="flex flex-col border-t border-white/10">
            {[
              ...NAV_LINKS,
              { label: 'Goals', href: '#goals' },
            ].map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold uppercase tracking-wide text-[#F5F5F5] hover:text-[#E85046] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-editorial text-xs text-[#E85046]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 text-sm text-[#F5F5F5]">
              <p className="font-editorial font-semibold tabular-nums">{GYM_INFO.hoursOpen}</p>
              <p className="text-[#A1A1AA]">
                {GYM_INFO.hoursClosed} · {GYM_INFO.shortLocation}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={GYM_INFO.phoneHref}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] hover:border-[#E85046]"
              >
                <Phone className="h-4 w-4 text-[#E85046]" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl('Hello Naogaon Gold Gym! I would like membership details.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#E85046] px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F5F5]"
              >
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
