import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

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
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.facility-slide-text',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [facility.id]);

  return (
    <div
      ref={panelRef}
      className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#151515] min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] p-6 sm:p-8 lg:p-10"
      style={
        !facility.bgImage
          ? {
              backgroundImage:
                'radial-gradient(circle at 80% 18%, rgba(233, 75, 75, 0.16) 0%, rgba(21, 21, 21, 0) 58%)',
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
        <span className="facility-slide-text font-display text-5xl sm:text-7xl font-bold leading-none text-[#E94B4B] tabular-nums">
          {facility.number}
        </span>
        <span className="facility-slide-text font-editorial text-xs tracking-[0.18em] uppercase text-[#F5F3EF]/85 border border-white/12 bg-[#0B0B0B]/70 backdrop-blur-sm rounded-full px-3.5 py-1.5">
          {facility.category}
        </span>
      </div>

      {/* Center Emblem */}
      <div className="relative z-10 my-8 flex items-center justify-center">
        <div className="facility-slide-text flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#E94B4B]/45 bg-[#0B0B0B]/85 backdrop-blur-sm text-[#E94B4B]">
          <IconComp className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Details */}
      <div className="relative z-10 border-t border-white/15 pt-5">
        <h3 className="facility-slide-text font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EF] uppercase leading-[0.95] break-words">
          {facility.title}
        </h3>
        <p className="facility-slide-text mt-3 max-w-xl text-sm sm:text-base text-[#F5F3EF]/85 leading-relaxed">
          {facility.description}
        </p>
        <div className="facility-slide-text mt-5">
          <a
            href={getWhatsAppUrl(`Hello Naogaon Gold Gym! I have a question about ${facility.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-editorial text-xs font-bold tracking-wider uppercase text-[#E94B4B] hover:text-[#F5F3EF] transition-colors"
          >
            Inquire On WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function FacilitiesSection() {
  const [activeId, setActiveId] = useState<string>(FACILITIES[0].id);
  const activeFacility = FACILITIES.find((f) => f.id === activeId) || FACILITIES[0];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.facility-head-reveal',
        { y: 22, opacity: 0 },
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

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <div className="facility-head-reveal lg:col-span-3 flex items-baseline gap-3">
            <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-[#E94B4B] tabular-nums">
              02
            </span>
            <span className="font-editorial text-xs uppercase tracking-[0.2em] text-[#999999]">
              Facilities &amp; Services
            </span>
          </div>
          <div className="facility-head-reveal lg:col-span-6">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.4rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Ten Essential Spaces <span className="text-[#E94B4B]">Under One Roof.</span>
            </h2>
          </div>
          <div className="facility-head-reveal lg:col-span-3">
            <p className="text-sm text-[#999999] leading-relaxed">
              Select any facility below to inspect training, recovery, and lifestyle spaces.
            </p>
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
                  className={`group flex min-h-[54px] w-full items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#E94B4B] ${
                    isSelected
                      ? 'bg-[#151515] text-[#F5F3EF]'
                      : 'bg-transparent text-[#999999] hover:bg-[#151515]/60 hover:text-[#F5F3EF]'
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-editorial text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-[#E94B4B] font-bold' : 'text-[#999999] group-hover:text-[#E94B4B]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-semibold tracking-wide uppercase leading-tight break-words">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-[#E94B4B]'
                        : 'text-[#999999] group-hover:translate-x-0.5 group-hover:text-[#F5F3EF]'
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
