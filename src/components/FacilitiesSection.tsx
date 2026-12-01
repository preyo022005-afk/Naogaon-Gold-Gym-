import { useState } from 'react';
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

  return (
    <div
      className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#151515] min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] p-6 sm:p-8 lg:p-10"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 18%, rgba(233, 75, 75, 0.16) 0%, rgba(21, 21, 21, 0) 58%)',
      }}
    >
      {/* Top Row: Number & Category */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="font-display text-5xl sm:text-7xl font-bold leading-none text-[#E94B4B] tabular-nums">
          {facility.number}
        </span>
        <span className="font-editorial text-xs tracking-[0.18em] uppercase text-[#F5F3EF]/85 border border-white/12 bg-white/[0.06] rounded-full px-3.5 py-1.5">
          {facility.category}
        </span>
      </div>

      {/* Center Emblem */}
      <div className="relative z-10 my-8 flex items-center justify-center">
        <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#E94B4B]/40 bg-[#0B0B0B] text-[#E94B4B]">
          <IconComp className="h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom Details */}
      <div className="relative z-10 border-t border-white/10 pt-5">
        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F3EF] uppercase leading-[0.95] break-words">
          {facility.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm sm:text-base text-[#999999] leading-relaxed">
          {facility.description}
        </p>
        <div className="mt-5">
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

  return (
    <section
      id="facilities"
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <div className="lg:col-span-3 flex items-baseline gap-3">
            <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-[#E94B4B] tabular-nums">
              02
            </span>
            <span className="font-editorial text-xs uppercase tracking-[0.2em] text-[#999999]">
              Facilities &amp; Services
            </span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.4rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Ten Essential Spaces <span className="text-[#E94B4B]">Under One Roof.</span>
            </h2>
          </div>
          <div className="lg:col-span-3">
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
