import { useRef } from 'react';
import { GYM_INFO } from '../data/gymData';
import { AnimatedSectionNumber, KineticBlock, MaskedLine, useInViewOnce } from './KineticText';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#151515] text-[#F5F3EF] border-t border-white/10"
    >
      {/* Kinetic Brand Values Marquee */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0B0B0B] py-3.5 sm:py-4">
        <div className="animate-marquee flex items-center gap-8 sm:gap-10 whitespace-nowrap font-display text-base sm:text-xl font-bold tracking-[0.18em] text-[#F5F3EF] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
              <span className="text-[#E85046]">Strength</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span>Energy</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span className="text-[#E85046]">Discipline</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span>Confidence</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span>Your Fitness, Our Commitment</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span className="text-[#E85046]">Naogaon Gold Gym</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Asymmetric Split */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Unchanged Original Logo Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl border border-white/12 bg-[#0B0B0B] p-8 sm:p-12 lg:p-14 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#E85046]/12 blur-[70px]"
            />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="h-44 w-44 sm:h-56 sm:w-56 lg:h-60 lg:w-60 overflow-hidden rounded-full bg-[#0B0B0B] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <img
                  src={GYM_INFO.logoSrc}
                  alt="Official Naogaon Gold Gym Logo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <p className="mt-7 font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#F5F3EF] uppercase">
                Naogaon Gold Gym
              </p>
              <p className="mt-1.5 font-editorial text-xs tracking-[0.15em] text-[#E85046] uppercase">
                {GYM_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Copy with Masked Headline & Bengali Quote Block */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <KineticBlock visible={inView} delayMs={40}>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-editorial text-xs font-semibold tracking-[0.15em] text-[#E85046] uppercase">
                  <AnimatedSectionNumber target={1} /> · About The Gym
                </span>
                <span className="font-editorial text-xs uppercase tracking-[0.15em] text-[#A1A1AA]">
                  {GYM_INFO.shortLocation}
                </span>
              </div>
            </KineticBlock>

            <h2 className="font-display text-[clamp(2.35rem,4.8vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F5F5F5] uppercase text-balance break-words">
              <MaskedLine visible={inView} delayMs={90}>
                More Than A Gym.
              </MaskedLine>
              <MaskedLine visible={inView} delayMs={170} className="text-stroke-coral">
                A Complete Fitness
              </MaskedLine>
              <MaskedLine visible={inView} delayMs={250} className="text-[#E85046]">
                Experience.
              </MaskedLine>
            </h2>

            <KineticBlock visible={inView} delayMs={280}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <p className="text-[15px] sm:text-base text-[#D4D4D8] leading-relaxed">
                  Located at Time Square Building, 4th Floor in Arazi Naogaon, Naogaon Gold Gym brings
                  training, trainer guidance, and everyday lifestyle facilities together in one clean,
                  focused destination.
                </p>

                <p className="text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
                  With dedicated AC and Non-AC membership options for both ladies and gents, members
                  can train at their own pace from 7:00 AM to 11:00 PM (closed Fridays).
                </p>
              </div>
            </KineticBlock>

            {/* Sleek Editorial Bengali Quote Block */}
            <KineticBlock visible={inView} delayMs={350}>
              <blockquote className="border-l-2 border-[#E85046] bg-white/[0.03] rounded-r-xl px-5 py-4 sm:px-6 sm:py-5">
                <p
                  lang="bn"
                  className="font-bengali text-[17px] sm:text-xl font-medium leading-[1.75] tracking-[0.01em] text-[#F5F5F5]"
                >
                  “{GYM_INFO.bengaliAbout}”
                </p>
                <footer className="mt-2 font-editorial text-[10px] font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
                  Naogaon Gold Gym · Philosophy
                </footer>
              </blockquote>
            </KineticBlock>

            <KineticBlock visible={inView} delayMs={420}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-editorial text-xs font-medium uppercase tracking-[0.12em] text-[#A1A1AA] tabular-nums">
                <span className="text-[#F5F5F5] font-semibold">{GYM_INFO.hoursOpen}</span>
                <span aria-hidden="true" className="text-[#E85046]">·</span>
                <span>{GYM_INFO.hoursClosed}</span>
                <span aria-hidden="true" className="text-[#E85046]">·</span>
                <span>Arazi Naogaon</span>
              </div>
            </KineticBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
