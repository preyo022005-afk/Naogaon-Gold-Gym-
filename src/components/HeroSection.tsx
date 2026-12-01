import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { HeroMotionController } from './HeroMotionController';
import { KineticBlock, MaskedLine } from './KineticText';
import referenceAthleteImg from '../assets/images/hero_athlete_cutout_1796126190383.jpg';

const HERO_CURL_VIDEO_SRC =
  '/assets/aistudio/Muscular_man_performing_bicep_curls_e23e93c3_3842485a.mp4';

export function HeroSection() {
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (revealed) return;
    const id = window.requestAnimationFrame(() => setRevealed(true));
    return () => window.cancelAnimationFrame(id);
  }, [revealed]);

  // Desktop 3D foreground cards aligned in a clean outer-right vertical column,
  // completely separated from the athlete's head, torso, outstretched arms, and bottom-left REP badge.
  const desktopCards = (
    <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 flex w-[186px] xl:w-[206px] flex-col gap-3.5">
      <div className="rounded-xl border border-white/12 bg-[#141414]/85 backdrop-blur-md p-3.5 shadow-[0_16px_36px_rgba(0,0,0,0.45)]">
        <p className="font-editorial text-[10px] font-semibold tracking-[0.14em] text-[#E85046] uppercase">
          Opening Hours
        </p>
        <p className="mt-1 font-editorial text-xs font-semibold text-[#F5F5F5] tabular-nums">
          {GYM_INFO.hoursOpen}
        </p>
        <p className="mt-0.5 font-editorial text-[10px] tracking-[0.1em] text-[#A1A1AA] uppercase">
          {GYM_INFO.hoursClosed}
        </p>
      </div>

      <div className="rounded-xl border border-white/12 bg-[#141414]/85 backdrop-blur-md p-3.5 shadow-[0_16px_36px_rgba(0,0,0,0.45)]">
        <p className="font-editorial text-[10px] font-semibold tracking-[0.14em] text-[#E85046] uppercase">
          Fitness Goals
        </p>
        <ul className="mt-1 space-y-0.5 text-xs font-medium text-[#D4D4D8]">
          <li>Fat Loss</li>
          <li>Muscle Gain</li>
          <li className="text-[#A1A1AA]">Fitness Maintenance</li>
        </ul>
      </div>

      <div className="rounded-xl border border-white/12 bg-[#141414]/85 backdrop-blur-md p-3.5 shadow-[0_16px_36px_rgba(0,0,0,0.45)]">
        <p className="font-editorial text-[10px] font-semibold tracking-[0.14em] text-[#E85046] uppercase">
          Location
        </p>
        <p className="mt-1 text-xs font-semibold text-[#F5F5F5]">
          Time Square Building
        </p>
        <p className="mt-0.5 font-editorial text-[10px] tracking-[0.1em] text-[#A1A1AA] uppercase">
          4th Floor, Naogaon
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="hero"
      className="relative w-full overflow-x-clip bg-[#0B0B0B] pt-[76px] pb-12 sm:pt-24 sm:pb-14 lg:min-h-[100svh] lg:flex lg:items-center lg:pt-20 lg:pb-0"
    >
      {/* Subtle ambient background luminance behind the hero stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 42% 56% at 68% 48%, rgba(232, 80, 70, 0.045) 0%, rgba(11, 11, 11, 1) 74%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6 lg:gap-4">
          {/* LEFT SIDE (~48% on Desktop): Athletic Display Typography & Primary Actions */}
          <div className="w-full lg:w-[47%] relative z-20 flex flex-col">
            <KineticBlock visible={revealed} delayMs={40}>
              <p className="font-editorial text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#A1A1AA] uppercase">
                Naogaon Gold Gym — {GYM_INFO.cityLocation}
              </p>
            </KineticBlock>

            {/* Masked Display Headline with clean 1.04 line-height & -0.015em tracking */}
            <h1 className="mt-3 sm:mt-4 font-display font-bold uppercase tracking-[-0.015em]">
              <MaskedLine
                visible={revealed}
                delayMs={80}
                className="text-[clamp(1.95rem,8vw,3.65rem)] leading-[1.04] text-[#F5F5F5] whitespace-nowrap"
              >
                Build Your Legacy.
              </MaskedLine>
              <MaskedLine
                visible={revealed}
                delayMs={160}
                className="text-[clamp(3.15rem,13.5vw,5.85rem)] leading-[1.02] text-[#E85046]"
              >
                Seize Your
              </MaskedLine>
              <MaskedLine
                visible={revealed}
                delayMs={240}
                className="text-[clamp(3.15rem,13.5vw,5.85rem)] leading-[1.03] text-stroke-coral"
              >
                Strength.
              </MaskedLine>
            </h1>

            {/* MOBILE & TABLET (< lg): Unobstructed 3D Athlete Stage + Clean Stacked Info Cards Below */}
            <div className="relative my-4 lg:hidden w-full">
              <HeroMotionController
                videoSrc={!isDesktop ? HERO_CURL_VIDEO_SRC : undefined}
                fallbackImageSrc={referenceAthleteImg}
                alt="Muscular fitness athlete performing alternating dumbbell bicep curls at Naogaon Gold Gym"
                className="mx-auto w-full max-w-[390px] sm:max-w-[440px] aspect-[3/4]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0B0B0B] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0B0B0B] to-transparent"
                />
              </HeroMotionController>

              {/* Safe-margined structured card grid below athlete (zero collision with model or REP badge) */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="rounded-xl border border-white/10 bg-[#141414]/90 p-3.5">
                  <p className="font-editorial text-[10px] font-semibold tracking-[0.12em] text-[#E85046] uppercase">
                    Opening Hours
                  </p>
                  <p className="mt-1 font-editorial text-xs font-semibold text-[#F5F5F5] tabular-nums leading-snug">
                    {GYM_INFO.hoursOpen}
                  </p>
                  <p className="mt-0.5 font-editorial text-[10px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                    {GYM_INFO.hoursClosed}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#141414]/90 p-3.5">
                  <p className="font-editorial text-[10px] font-semibold tracking-[0.12em] text-[#E85046] uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F5F5F5] leading-snug">
                    Time Square Building
                  </p>
                  <p className="mt-0.5 font-editorial text-[10px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                    4th Floor, Naogaon
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-white/10 bg-[#141414]/90 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-editorial text-[10px] font-semibold tracking-[0.12em] text-[#E85046] uppercase">
                    Fitness Goals
                  </p>
                  <p className="text-xs font-medium text-[#D4D4D8] leading-snug">
                    Fat Loss · Muscle Gain · Fitness Maintenance
                  </p>
                </div>
              </div>
            </div>

            <KineticBlock visible={revealed} delayMs={300}>
              <p className="mt-2 sm:mt-5 max-w-md text-[15px] sm:text-base text-[#D4D4D8] leading-relaxed">
                Train with purpose. Build strength. Become a stronger version of yourself.
              </p>
            </KineticBlock>

            {/* Dual Pill CTAs */}
            <KineticBlock visible={revealed} delayMs={370}>
              <div className="mt-5 sm:mt-7 flex flex-row flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#membership"
                  className="inline-flex min-h-[46px] sm:min-h-[50px] flex-1 sm:flex-none items-center justify-center rounded-full bg-[#F5F5F5] px-6 sm:px-8 py-3 font-sans text-xs sm:text-[13px] font-bold tracking-[0.06em] uppercase text-[#0B0B0B] transition-colors duration-200 hover:bg-[#E85046] hover:text-[#F5F5F5] whitespace-nowrap"
                >
                  Get Started Today
                </a>

                <a
                  href="#about"
                  className="group inline-flex min-h-[46px] sm:min-h-[50px] flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-full border border-white/25 bg-transparent px-5 sm:px-6 py-2.5 font-sans text-xs sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-[#F5F5F5] transition-colors duration-200 hover:border-[#E85046] hover:text-[#E85046] whitespace-nowrap"
                >
                  <span>Explore The Gym</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/35 group-hover:border-[#E85046] transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </KineticBlock>
          </div>

          {/* RIGHT SIDE (~53% on Desktop): Athlete Left-Center + 3D Cards in Dedicated Right Track */}
          <div className="hidden lg:flex lg:w-[53%] relative items-end justify-start self-stretch min-h-[620px] xl:min-h-[680px]">
            <HeroMotionController
              videoSrc={isDesktop ? HERO_CURL_VIDEO_SRC : undefined}
              fallbackImageSrc={referenceAthleteImg}
              alt="Muscular fitness athlete performing alternating dumbbell bicep curls at Naogaon Gold Gym"
              className="w-full"
              athleteClassName="w-[410px] xl:w-[465px] aspect-[3/4]"
              foregroundCards={desktopCards}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B0B0B]/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0B0B] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0B0B0B] to-transparent"
              />
            </HeroMotionController>
          </div>
        </div>
      </div>
    </section>
  );
}
