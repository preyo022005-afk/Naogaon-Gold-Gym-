import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import referenceAthleteImg from '../assets/images/hero_athlete_cutout_1796126190383.jpg';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden bg-[#0B0B0B] pt-[74px] pb-10 sm:pt-24 sm:pb-12 lg:min-h-[100svh] lg:flex lg:items-center lg:pt-20 lg:pb-0"
    >
      {/* Subtle ambient depth behind the athlete on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 62% at 72% 48%, rgba(255, 255, 255, 0.03) 0%, rgba(11, 11, 11, 1) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6 lg:gap-4">
          {/* LEFT SIDE (~52% on Desktop): Reference Editorial Typography & CTAs */}
          <div className="w-full lg:w-[52%] relative z-20 flex flex-col">
            <p className="hero-stagger font-editorial text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#999999] uppercase">
              Naogaon Gold Gym — {GYM_INFO.cityLocation}
            </p>

            {/* Exact Reference Headline Hierarchy & Proportions */}
            <h1 className="hero-stagger mt-2.5 sm:mt-4 font-display font-bold uppercase tracking-[-0.01em]">
              <span className="block text-[clamp(1.95rem,8.4vw,3.85rem)] leading-[0.98] text-[#F5F3EF] whitespace-nowrap">
                Build Your Legacy.
              </span>
              <span className="block text-[clamp(3.3rem,14.5vw,6.35rem)] leading-[0.88] text-[#E94B4B]">
                Seize Your
              </span>
              <span className="block text-[clamp(3.3rem,14.5vw,6.35rem)] leading-[0.9] text-[#E94B4B]">
                Strength.
              </span>
            </h1>

            {/* MOBILE & TABLET (< lg): Prominent Athlete with Floating Glass Cards Around Him */}
            <div className="relative my-3 lg:hidden w-full">
              <div className="relative mx-auto w-full max-w-[440px] md:max-w-[540px] aspect-[3/4] overflow-hidden">
                <img
                  src={referenceAthleteImg}
                  alt="Muscular fitness athlete holding dumbbells at Naogaon Gold Gym"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top select-none"
                />
                {/* Seamless #0B0B0B edge blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/30"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0B0B0B] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0B0B0B] to-transparent"
                />

                {/* CARD 1: Top-Left Negative Space Above Dumbbell/Shoulder */}
                <div className="hero-stagger animate-float-slow pointer-events-none absolute top-3 left-0 z-20 w-[144px] sm:w-[172px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <p className="font-editorial text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] text-[#E94B4B] uppercase">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F5F3EF] tabular-nums leading-tight">
                    {GYM_INFO.hoursOpen}
                  </p>
                  <p className="mt-0.5 font-editorial text-[10px] text-[#999999] uppercase">
                    {GYM_INFO.hoursClosed}
                  </p>
                </div>

                {/* CARD 2: Top-Right Negative Space Above Left Shoulder */}
                <div className="hero-stagger animate-float-slow-delayed pointer-events-none absolute top-3 right-0 z-20 w-[138px] sm:w-[168px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <p className="font-editorial text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] text-[#E94B4B] uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F5F3EF] leading-tight">
                    Time Square Building
                  </p>
                  <p className="mt-0.5 font-editorial text-[10px] text-[#999999]">
                    4th Floor, Naogaon
                  </p>
                </div>

                {/* CARD 3: Bottom-Right Edge Near Waist */}
                <div className="hero-stagger animate-float-slow pointer-events-none absolute bottom-3 right-0 z-20 w-[152px] sm:w-[180px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <p className="font-editorial text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] text-[#E94B4B] uppercase">
                    Fitness Goals
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#F5F3EF] leading-snug">
                    Fat Loss · Muscle Gain · Fitness Maintenance
                  </p>
                </div>
              </div>
            </div>

            <p className="hero-stagger mt-1 sm:mt-5 max-w-md text-sm sm:text-[15px] text-[#999999] leading-relaxed">
              Train with purpose. Build strength. Become a stronger version of yourself.
            </p>

            {/* Dual Pill CTAs matching reference proportions */}
            <div className="hero-stagger mt-5 sm:mt-7 flex flex-row flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#membership"
                className="inline-flex min-h-[46px] sm:min-h-[50px] flex-1 sm:flex-none items-center justify-center rounded-full bg-[#F5F3EF] px-6 sm:px-8 py-3 font-editorial text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase text-[#0B0B0B] transition-colors duration-200 hover:bg-[#E94B4B] hover:text-[#F5F3EF] whitespace-nowrap"
              >
                Get Started Today
              </a>

              <a
                href="#about"
                className="group inline-flex min-h-[46px] sm:min-h-[50px] flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-full border border-white/30 bg-transparent px-5 sm:px-6 py-2.5 font-editorial text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F3EF] transition-colors duration-200 hover:border-[#E94B4B] hover:text-[#E94B4B] whitespace-nowrap"
              >
                <span>Explore The Gym</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 group-hover:border-[#E94B4B] transition-colors">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE (~48% on Desktop): Dominant Reference Model + Floating Glass Cards */}
          <div className="hidden lg:flex lg:w-[48%] relative items-end justify-center self-stretch min-h-[640px] xl:min-h-[700px]">
            <div
              className="relative w-full max-w-[540px] xl:max-w-[590px] aspect-[3/4] transition-transform duration-150 ease-out"
              style={{
                transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 6}px, 0)`,
              }}
            >
              <img
                src={referenceAthleteImg}
                alt="Muscular fitness athlete holding dumbbells at Naogaon Gold Gym"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top select-none"
              />
              {/* Seamless #0B0B0B perimeter blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0B0B] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0B0B0B] to-transparent"
              />

              {/* CARD 1: Upper-Right Over Shoulder/Arm Edge (Reference: TRENDING) */}
              <div className="hero-stagger animate-float-slow pointer-events-none absolute top-[40%] right-[1%] z-20 w-[188px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <p className="font-editorial text-[10px] font-semibold tracking-[0.18em] text-[#E94B4B] uppercase">
                  Opening Hours
                </p>
                <p className="mt-1 text-sm font-semibold text-[#F5F3EF] tabular-nums">
                  {GYM_INFO.hoursOpen}
                </p>
                <p className="mt-0.5 font-editorial text-[11px] text-[#999999] uppercase">
                  {GYM_INFO.hoursClosed}
                </p>
              </div>

              {/* CARD 2: Mid-Right Lower-Left Offset Over Waist/Ribs (Reference: THIS WEEK) */}
              <div className="hero-stagger animate-float-slow-delayed pointer-events-none absolute top-[58%] right-[14%] z-20 w-[200px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <p className="font-editorial text-[10px] font-semibold tracking-[0.18em] text-[#E94B4B] uppercase">
                  Fitness Goals
                </p>
                <ul className="mt-1 space-y-0.5 text-xs font-medium text-[#F5F3EF]">
                  <li>Fat Loss</li>
                  <li>Muscle Gain</li>
                  <li className="text-[#999999]">Fitness Maintenance</li>
                </ul>
              </div>

              {/* CARD 3: Bottom-Right Corner (Reference: Bottom-Right Anchor) */}
              <div className="hero-stagger animate-float-slow pointer-events-none absolute bottom-[6%] right-[1%] z-20 w-[195px] rounded-xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <p className="font-editorial text-[10px] font-semibold tracking-[0.18em] text-[#E94B4B] uppercase">
                  Location
                </p>
                <p className="mt-1 text-xs font-semibold text-[#F5F3EF]">
                  Time Square Building
                </p>
                <p className="mt-0.5 font-editorial text-[11px] text-[#999999]">
                  4th Floor, Naogaon
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
