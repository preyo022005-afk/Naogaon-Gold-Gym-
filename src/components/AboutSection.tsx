import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GYM_INFO } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 24, opacity: 0 },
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
      id="about"
      ref={sectionRef}
      className="relative bg-[#151515] text-[#F5F3EF] border-t border-white/10"
    >
      {/* Kinetic Brand Values Marquee */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0B0B0B] py-3.5 sm:py-4">
        <div className="animate-marquee flex items-center gap-8 sm:gap-10 whitespace-nowrap font-display text-base sm:text-xl font-bold tracking-[0.2em] text-[#F5F3EF] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
              <span className="text-[#E94B4B]">Strength</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
              <span>Energy</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
              <span className="text-[#E94B4B]">Discipline</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
              <span>Confidence</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
              <span>Your Fitness, Our Commitment</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
              <span className="text-[#E94B4B]">Naogaon Gold Gym</span>
              <span aria-hidden="true" className="text-[#999999]">·</span>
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
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#E94B4B]/12 blur-[70px]"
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
              <p className="mt-1.5 font-editorial text-xs tracking-[0.18em] text-[#E94B4B] uppercase">
                {GYM_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <div className="about-reveal flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
                01 · About The Gym
              </span>
              <span className="font-editorial text-xs uppercase tracking-widest text-[#999999]">
                {GYM_INFO.shortLocation}
              </span>
            </div>

            <h2 className="about-reveal font-display text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[0.94] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              More Than A Gym.{' '}
              <span className="text-[#E94B4B]">A Complete Fitness</span> Experience.
            </h2>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              <p className="text-sm sm:text-base text-[#F5F3EF]/85 leading-relaxed">
                Located at Time Square Building, 4th Floor in Arazi Naogaon, Naogaon Gold Gym brings
                training, trainer guidance, and everyday lifestyle facilities together in one clean,
                focused destination.
              </p>

              <p className="text-sm sm:text-base text-[#999999] leading-relaxed">
                With dedicated AC and Non-AC membership options for both ladies and gents, members
                can train at their own pace from 7:00 AM to 11:00 PM (closed Fridays).
              </p>
            </div>

            <div className="about-reveal border-y border-white/10 py-5 my-1">
              <p
                lang="bn"
                className="text-base sm:text-xl font-semibold leading-relaxed text-[#F5F3EF]"
              >
                “{GYM_INFO.bengaliAbout}”
              </p>
            </div>

            <div className="about-reveal flex flex-wrap items-center gap-x-5 gap-y-2 font-editorial text-xs font-medium uppercase tracking-wider text-[#999999] tabular-nums">
              <span className="text-[#F5F3EF] font-semibold">{GYM_INFO.hoursOpen}</span>
              <span aria-hidden="true" className="text-[#E94B4B]">·</span>
              <span>{GYM_INFO.hoursClosed}</span>
              <span aria-hidden="true" className="text-[#E94B4B]">·</span>
              <span>Arazi Naogaon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
