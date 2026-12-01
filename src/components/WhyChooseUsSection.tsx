import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_PILLARS } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-head-reveal',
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

      gsap.fromTo(
        '.pillar-row',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative bg-[#151515] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="why-head-reveal font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
              06 · Why Choose Us
            </p>
            <h2 className="why-head-reveal mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Your Goals. <br />
              Your Pace. <br />
              <span className="text-[#E94B4B]">Your Fitness Journey.</span>
            </h2>
            <p className="why-head-reveal mt-5 max-w-md text-sm sm:text-base text-[#999999] leading-relaxed">
              Everything at Naogaon Gold Gym is built to support steady, focused progress in a
              welcoming, well-maintained space.
            </p>
          </div>

          {/* Right Numbered Pillars */}
          <div className="lg:col-span-7 border-t border-white/10">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="pillar-row group flex items-start gap-4 sm:gap-6 border-b border-white/10 py-6 sm:py-8 px-2 sm:px-4 transition-colors hover:bg-white/[0.03]"
              >
                <span className="font-display text-4xl sm:text-5xl font-bold leading-none text-[#E94B4B] tabular-nums shrink-0 pt-0.5">
                  {pillar.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#F5F3EF] uppercase group-hover:text-[#E94B4B] transition-colors break-words">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#999999] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
