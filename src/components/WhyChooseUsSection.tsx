import { useRef } from 'react';
import { WHY_CHOOSE_PILLARS } from '../data/gymData';
import { AnimatedSectionNumber, KineticBlock, MaskedLine, useInViewOnce } from './KineticText';

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef);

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
            <KineticBlock visible={inView} delayMs={40}>
              <p className="font-editorial text-xs font-semibold tracking-[0.15em] text-[#E85046] uppercase">
                <AnimatedSectionNumber target={6} /> · Why Choose Us
              </p>
            </KineticBlock>
            <h2 className="mt-4 font-display text-[clamp(2.45rem,5.2vw,4.55rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F5F5F5] uppercase text-balance break-words">
              <MaskedLine visible={inView} delayMs={90}>
                Your Goals.
              </MaskedLine>
              <MaskedLine visible={inView} delayMs={160}>
                Your Pace.
              </MaskedLine>
              <MaskedLine visible={inView} delayMs={240} className="text-stroke-coral">
                Your Fitness Journey.
              </MaskedLine>
            </h2>
            <KineticBlock visible={inView} delayMs={310}>
              <p className="mt-5 max-w-md text-[15px] sm:text-base text-[#D4D4D8] leading-relaxed">
                Everything at Naogaon Gold Gym is built to support steady, focused progress in a
                welcoming, well-maintained space.
              </p>
            </KineticBlock>
          </div>

          {/* Right Numbered Pillars */}
          <div className="lg:col-span-7 border-t border-white/10">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <KineticBlock key={pillar.number} visible={inView} delayMs={120 + idx * 70}>
                <div className="group flex items-start gap-4 sm:gap-6 border-b border-white/10 py-6 sm:py-8 px-2 sm:px-4 transition-colors duration-200 hover:bg-white/[0.03]">
                  <span className="font-display text-4xl sm:text-5xl font-bold leading-none text-[#E85046] tabular-nums shrink-0 pt-0.5">
                    {pillar.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold leading-[1.08] tracking-[-0.01em] text-[#F5F5F5] uppercase transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#E85046] break-words">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>
              </KineticBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
