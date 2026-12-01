import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Eye, X } from 'lucide-react';
import { GYM_INFO, MEMBERSHIP_CATEGORIES, MembershipCategory, getWhatsAppUrl } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

function getDurationUnit(duration: string, isPermanent?: boolean): string {
  if (isPermanent) return '/ one-time';
  const normalized = duration.toLowerCase();
  if (normalized === '1 year') return '/ year';
  return `/ ${normalized}`;
}

function getCategoryFloorAccessLabel(categoryId: string): string {
  switch (categoryId) {
    case 'ac-both':
      return 'Full AC gym floor access (Ladies & Gents)';
    case 'non-ac-gents':
      return 'Full Non-AC gym floor access (Gents)';
    case 'non-ac-ladies':
      return 'Full Non-AC gym floor access (Ladies)';
    case 'treadmill-both':
      return 'Full gym & treadmill access (Ladies & Gents)';
    default:
      return 'Full gym floor access';
  }
}

function getTierHighlights(category: MembershipCategory, tier: MembershipCategory['tiers'][number]): string[] {
  const highlights = [getCategoryFloorAccessLabel(category.id)];

  if (tier.isPermanent) {
    highlights.push(`Admission fee included (${tier.note})`);
  } else {
    highlights.push('Zero admission fee');
  }

  if (tier.bonus) {
    highlights.push(`${tier.bonus.replace(/^\+\s*/, '+')} bonus included`);
  } else {
    highlights.push(`Open ${GYM_INFO.hoursOpen} (${GYM_INFO.hoursClosed})`);
  }

  return highlights;
}

function CategoryPricingPanel({
  category,
  selectedTierIdx,
  onSelectTier,
}: {
  category: MembershipCategory;
  selectedTierIdx: number;
  onSelectTier: (idx: number) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tier-reveal',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [category.id]);

  const chosenTier = category.tiers[selectedTierIdx] || category.tiers[0];
  const whatsappMsg = `Hello Naogaon Gold Gym! I want to inquire about ${category.name} — ${chosenTier.duration} (${chosenTier.price}${chosenTier.bonus ? ` ${chosenTier.bonus}` : ''}).`;

  return (
    <div ref={panelRef} className="text-[#F5F3EF]">
      {/* Category Header Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5 sm:pb-6">
        <div className="min-w-0">
          <p className="tier-reveal font-editorial text-xs font-semibold tracking-[0.18em] text-[#E85046] uppercase">
            {category.climate} Package
          </p>
          <h3 className="tier-reveal mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F3EF] uppercase break-words">
            {category.name}
          </h3>
          <p className="tier-reveal mt-1.5 text-xs sm:text-sm text-[#9CA3AF]">
            Permanent membership breakdown:{' '}
            <span className="text-[#F5F3EF] font-semibold tabular-nums">
              {category.permanentBreakdown}
            </span>
          </p>
        </div>

        <a
          href={getWhatsAppUrl(whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="tier-reveal inline-flex min-h-[46px] w-full md:w-auto items-center justify-center gap-2 rounded-full bg-[#E85046] px-6 py-3 font-editorial text-xs sm:text-sm font-semibold tracking-wider uppercase text-white transition-colors hover:bg-white hover:text-[#0B0B0B] whitespace-nowrap shrink-0"
        >
          Inquire on WhatsApp
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* 4 Standalone Dark SaaS-Style Pricing Cards */}
      <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {category.tiers.map((tier, idx) => {
          const isSelected = idx === selectedTierIdx;
          const durationUnit = getDurationUnit(tier.duration, tier.isPermanent);
          const subtitle = tier.isPermanent
            ? `Admission included — ${tier.note}`
            : `Standard term — ${tier.note}`;
          const highlights = getTierHighlights(category, tier);
          const cardWhatsappMsg = `Hello Naogaon Gold Gym! I want to inquire about ${category.name} — ${tier.duration} (${tier.price}${tier.bonus ? ` ${tier.bonus}` : ''}).`;
          const compactBonus = tier.bonus ? tier.bonus.replace(/^\+\s*/, '+') : null;

          return (
            <article
              key={tier.duration}
              onClick={() => onSelectTier(idx)}
              className={`tier-reveal group relative flex flex-col rounded-2xl border p-6 sm:p-7 transition-colors duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#E85046] bg-[#161616]'
                  : 'border-[#262626] bg-[#121212] hover:border-white/25'
              }`}
            >
              {/* Card Header: Title + Top-Right Pill Badge */}
              <div className="flex items-start justify-between gap-2.5">
                <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase leading-tight">
                  {tier.duration}
                </h4>

                {isSelected ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E85046]/35 bg-[#E85046]/15 px-2.5 py-1 font-editorial text-[11px] font-bold tracking-wider text-[#E85046] uppercase whitespace-nowrap">
                    <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                    Selected
                  </span>
                ) : compactBonus ? (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-[#E85046]/30 bg-[#E85046]/10 px-2.5 py-1 font-editorial text-[11px] font-bold tracking-wider text-[#E85046] uppercase whitespace-nowrap">
                    {compactBonus}
                  </span>
                ) : null}
              </div>

              {/* Subtitle */}
              <p className="mt-1.5 text-xs sm:text-sm text-[#9CA3AF] leading-snug">
                {subtitle}
              </p>

              {/* Hero Price Row */}
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl sm:text-[2.75rem] font-bold tracking-tight text-white tabular-nums leading-none">
                  {tier.price}
                </span>
                <span className="font-editorial text-xs sm:text-sm font-medium text-[#9CA3AF] whitespace-nowrap">
                  {durationUnit}
                </span>
              </div>

              {/* Full-Width Pill CTA Button */}
              <div className="mt-6">
                {isSelected ? (
                  <a
                    href={getWhatsAppUrl(cardWhatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full bg-[#E85046] px-4 py-3 font-editorial text-xs font-bold tracking-wide text-white transition-colors duration-200 hover:bg-[#d63f35] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85046]"
                  >
                    <span>Selected • Inquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTier(idx);
                    }}
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-white px-4 py-3 font-editorial text-xs font-bold tracking-wide text-[#0B0B0B] transition-colors duration-200 hover:bg-[#E85046] hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Select Plan
                  </button>
                )}
              </div>

              {/* Plan Highlights Checklist */}
              <div className="mt-6 border-t border-white/10 pt-5 flex-1">
                <p className="font-editorial text-xs font-medium text-[#9CA3AF]">
                  Plan highlights:
                </p>
                <ul className="mt-3 space-y-2.5">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E5E7EB] leading-snug">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#E85046]' : 'text-[#9CA3AF]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function MembershipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MEMBERSHIP_CATEGORIES[0].id);
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');
  const [selectedTiers, setSelectedTiers] = useState<Record<string, number>>({
    'ac-both': 2,
    'non-ac-gents': 2,
    'non-ac-ladies': 2,
    'treadmill-both': 2,
  });
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.membership-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeCategory =
    MEMBERSHIP_CATEGORIES.find((c) => c.id === activeCategoryId) || MEMBERSHIP_CATEGORIES[0];

  const handleSelectTier = (catId: string, tierIdx: number) => {
    setSelectedTiers((prev) => ({ ...prev, [catId]: tierIdx }));
  };

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <div>
            <p className="membership-reveal font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
              05 · Membership &amp; Pricing
            </p>
            <h2 className="membership-reveal mt-3 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Choose Your <span className="text-[#E94B4B]">Membership Plan.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="inline-flex rounded-full border border-white/12 bg-white/[0.06] p-1">
              <button
                type="button"
                onClick={() => setViewMode('focused')}
                className={`rounded-full px-4 py-2 font-editorial text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  viewMode === 'focused'
                    ? 'bg-[#F5F3EF] text-[#0B0B0B]'
                    : 'text-[#999999] hover:text-[#F5F3EF]'
                }`}
              >
                By Category
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`rounded-full px-4 py-2 font-editorial text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  viewMode === 'all'
                    ? 'bg-[#F5F3EF] text-[#0B0B0B]'
                    : 'text-[#999999] hover:text-[#F5F3EF]'
                }`}
              >
                All Plans
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-editorial text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] hover:border-[#E94B4B] hover:text-[#E94B4B] transition-colors whitespace-nowrap"
            >
              <Eye className="h-4 w-4 text-[#E94B4B]" aria-hidden="true" />
              Official Poster
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        {viewMode === 'focused' && (
          <div className="mt-6 sm:mt-8">
            <div
              role="tablist"
              aria-label="Membership categories"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-6"
            >
              {MEMBERSHIP_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`flex min-h-[58px] flex-col justify-center rounded-xl border px-4 sm:px-5 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#E94B4B] ${
                      isActive
                        ? 'border-[#E94B4B] bg-[#E94B4B] text-[#F5F3EF]'
                        : 'border-white/12 bg-white/[0.04] text-[#F5F3EF] hover:border-white/30'
                    }`}
                  >
                    <span
                      className={`font-editorial text-[11px] font-semibold uppercase tracking-wider ${
                        isActive ? 'text-[#F5F3EF]/85' : 'text-[#E94B4B]'
                      }`}
                    >
                      {cat.climate}
                    </span>
                    <span className="mt-0.5 font-display text-lg sm:text-xl font-bold uppercase tracking-wide break-words">
                      {cat.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            <CategoryPricingPanel
              category={activeCategory}
              selectedTierIdx={selectedTiers[activeCategory.id] ?? 2}
              onSelectTier={(idx) => handleSelectTier(activeCategory.id, idx)}
            />
          </div>
        )}

        {/* All 4 Categories Stacked */}
        {viewMode === 'all' && (
          <div className="mt-8 sm:mt-10 space-y-12 sm:space-y-14">
            {MEMBERSHIP_CATEGORIES.map((cat) => (
              <CategoryPricingPanel
                key={cat.id}
                category={cat}
                selectedTierIdx={selectedTiers[cat.id] ?? 2}
                onSelectTier={(idx) => handleSelectTier(cat.id, idx)}
              />
            ))}
          </div>
        )}

        {/* Terms Note */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs sm:text-sm text-[#999999]">
          <p>
            All prices are in Bangladeshi Taka (৳). The 3-month, 6-month, and 1-year prices are
            without admission fee.
          </p>
          <p className="font-editorial text-xs font-semibold text-[#F5F3EF] tabular-nums shrink-0">
            Call {GYM_INFO.phoneDisplay}
          </p>
        </div>
      </div>

      {/* Official Poster Modal */}
      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Naogaon Gold Gym Admission Package Poster"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/95 p-4 sm:p-8"
          onClick={() => setPosterOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-xl border border-white/15 bg-[#151515] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterOpen(false)}
              aria-label="Close official poster"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0B]/90 text-[#F5F3EF] hover:border-[#E94B4B] hover:text-[#E94B4B]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={GYM_INFO.posterSrc}
              alt="Official Naogaon Gold Gym Admission Package Poster"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
