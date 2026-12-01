import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Droplets,
  Dumbbell,
  Gamepad2,
  GlassWater,
  Lock,
  Scissors,
  ShieldCheck,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { FACILITIES, FacilityItem, getWhatsAppUrl } from '../data/gymData';
import { AnimatedSectionNumber, KineticBlock, MaskedLine, useInViewOnce } from './KineticText';

const FACILITY_ICONS: Record<string, typeof Dumbbell> = {
  'modern-equipment': Dumbbell,
  'cardio-zone': Activity,
  'expert-trainer': UserCheck,
  'salon-grooming': Scissors,
  'fresh-juice-bar': GlassWater,
  'sports-zone': Trophy,
  'billiard-game-zone': Gamepad2,
  'locker-facility': Lock,
  'shower-facility': Droplets,
  'clean-hygienic': ShieldCheck,
};

function FacilityVisualPanel({ facility }: { facility: FacilityItem }) {
  const IconComp = FACILITY_ICONS[facility.id] || Dumbbell;
  const [slideVisible, setSlideVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSlideVisible(true);
      return;
    }
    setSlideVisible(false);
    const id = window.requestAnimationFrame(() => setSlideVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, [facility.id]);

  return (
    <div
      className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#151515] min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] p-6 sm:p-8 lg:p-10"
      style={
        !facility.bgImage
          ? {
              backgroundImage:
                'radial-gradient(circle at 80% 18%, rgba(232, 80, 70, 0.16) 0%, rgba(21, 21, 21, 0) 58%)',
            }
          : undefined
      }
    >
      {/* Background Image (for Modern Gym Equipment slide & any mapped facility background) */}
      {facility.bgImage && (
        <>
          <img
            src={facility.bgImage}
            alt={facility.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-700"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/95 via-[#0B0B0B]/60 to-[#0B0B0B]/70"
          />
        </>
      )}

      {/* Top Row: Number & Category */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span
          className={`font-display text-5xl sm:text-7xl font-bold leading-none text-[#E85046] tabular-nums transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            slideVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {facility.number}
        </span>
        <span className="font-editorial text-xs tracking-[0.15em] uppercase text-[#F5F3EF]/85 border border-white/12 bg-[#0B0B0B]/70 backdrop-blur-sm rounded-full px-3.5 py-1.5">
          {facility.category}
        </span>
      </div>

      {/* Center Emblem */}
      <div className="relative z-10 my-8 flex items-center justify-center">
        <div
          className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#E85046]/45 bg-[#0B0B0B]/85 backdrop-blur-sm text-[#E85046] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            slideVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <IconComp className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Details */}
      <div className="relative z-10 border-t border-white/15 pt-5">
        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.015em] text-[#F5F5F5] uppercase leading-[1.04] break-words">
          <MaskedLine visible={slideVisible} delayMs={40}>
            {facility.title}
          </MaskedLine>
        </h3>
        <KineticBlock visible={slideVisible} delayMs={110}>
          <p className="mt-3 max-w-xl text-[15px] sm:text-base text-[#D4D4D8] leading-relaxed">
            {facility.description}
          </p>
        </KineticBlock>
        <KineticBlock visible={slideVisible} delayMs={170}>
          <div className="mt-5">
            <a
              href={getWhatsAppUrl(`Hello Naogaon Gold Gym! I have a question about ${facility.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-xs font-bold tracking-[0.12em] uppercase text-[#E85046] hover:text-[#F5F5F5] transition-colors"
            >
              Inquire On WhatsApp
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-rotate-45"
                aria-hidden="true"
              />
            </a>
          </div>
        </KineticBlock>
      </div>
    </div>
  );
}

export function FacilitiesSection() {
  const [activeId, setActiveId] = useState<string>(FACILITIES[0].id);
  const activeFacility = FACILITIES.find((f) => f.id === activeId) || FACILITIES[0];
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef);

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <div className="lg:col-span-3 flex items-baseline gap-3">
            <AnimatedSectionNumber
              target={2}
              className="font-display text-5xl sm:text-6xl font-bold leading-none text-[#E85046]"
            />
            <KineticBlock visible={inView} delayMs={60}>
              <span className="font-editorial text-xs uppercase tracking-[0.15em] text-[#A1A1AA]">
                Facilities &amp; Services
              </span>
            </KineticBlock>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F5F5F5] uppercase text-balance break-words">
              <MaskedLine visible={inView} delayMs={80}>
                Ten Essential Spaces
              </MaskedLine>
              <MaskedLine visible={inView} delayMs={160} className="text-stroke-coral">
                Under One Roof.
              </MaskedLine>
            </h2>
          </div>

          <div className="lg:col-span-3">
            <KineticBlock visible={inView} delayMs={220}>
              <p className="text-[15px] text-[#A1A1AA] leading-relaxed">
                Select any facility below to inspect training, recovery, and lifestyle spaces.
              </p>
            </KineticBlock>
          </div>
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-6">
            <FacilityVisualPanel facility={activeFacility} />
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 border-t border-white/10">
            {FACILITIES.map((item) => {
              const isSelected = item.id === activeFacility.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isSelected}
                  className={`group relative overflow-hidden flex min-h-[54px] w-full items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#E85046] ${
                    isSelected
                      ? 'bg-[#151515] text-[#F5F3EF]'
                      : 'bg-transparent text-[#A1A1AA] hover:text-[#F5F3EF]'
                  }`}
                >
                  {/* Subtle horizontal highlight sweep */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E85046]/14 via-[#E85046]/5 to-transparent transition-transform duration-300 ease-out ${
                      isSelected
                        ? 'translate-x-0'
                        : '-translate-x-full group-hover:translate-x-0 group-active:translate-x-0'
                    }`}
                  />

                  <div className="relative z-10 flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-editorial text-xs tracking-[0.15em] tabular-nums shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? 'text-[#E85046] font-bold'
                          : 'text-[#A1A1AA] group-hover:text-[#E85046] group-active:text-[#E85046]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`font-display text-lg sm:text-xl font-semibold tracking-wide uppercase leading-tight break-words transition-transform duration-200 ease-out ${
                        isSelected
                          ? 'translate-x-2 text-[#F5F3EF]'
                          : 'group-hover:translate-x-2 group-active:translate-x-1.5'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={`relative z-10 h-4 w-4 shrink-0 transition-all duration-200 ease-out ${
                      isSelected
                        ? 'text-[#E85046] translate-x-0.5 -translate-y-0.5 -rotate-45'
                        : 'text-[#A1A1AA] group-hover:text-[#E85046] group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:-rotate-45 group-active:-rotate-45'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
