import { useRef } from 'react';
import { ArrowUpRight, Flame, Dumbbell, Compass } from 'lucide-react';
import { FITNESS_GOALS, getWhatsAppUrl } from '../data/gymData';
import { AnimatedSectionNumber, KineticBlock, MaskedLine, useInViewOnce } from './KineticText';

const GOAL_ICONS = [Flame, Dumbbell, Compass];

export function GoalsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(sectionRef);

  return (
    <section
      id="goals"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <KineticBlock visible={inView} delayMs={40}>
            <p className="font-editorial text-xs font-semibold tracking-[0.15em] text-[#E85046] uppercase">
              <AnimatedSectionNumber target={3} /> · Train For Your Goal
            </p>
          </KineticBlock>
          <h2 className="mt-3 font-display text-[clamp(2.45rem,5.2vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F5F5F5] uppercase text-balance break-words">
            <MaskedLine visible={inView} delayMs={90}>
              Three Disciplines.
            </MaskedLine>
            <MaskedLine visible={inView} delayMs={180} className="text-stroke-coral">
              One Roof.
            </MaskedLine>
          </h2>
          <KineticBlock visible={inView} delayMs={260}>
            <p className="mx-auto mt-4 max-w-lg text-[15px] sm:text-base text-[#A1A1AA] leading-relaxed">
              Choose your training focus and move at your own pace with dedicated trainer guidance.
            </p>
          </KineticBlock>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {FITNESS_GOALS.map((goal, idx) => {
            const Icon = GOAL_ICONS[idx] || Flame;
            return (
              <KineticBlock
                key={goal.id}
                visible={inView}
                delayMs={160 + idx * 90}
                className="h-full"
              >
                <article className="group relative flex h-full min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#151515] p-6 sm:p-8 transition-colors duration-300 hover:border-[#E85046]/60">
                  {/* Goal Background Photography + Dark Contrast Scrim */}
                  <img
                    src={goal.bgImage}
                    alt={goal.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/55"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-[#E85046] tabular-nums">
                      {goal.index}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B0B0B]/75 backdrop-blur-sm text-[#E85046]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.015em] text-[#F5F5F5] uppercase leading-[1.05] break-words">
                      <MaskedLine visible={inView} delayMs={220 + idx * 90}>
                        {goal.index} — {goal.title}
                      </MaskedLine>
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-base text-[#D4D4D8] leading-relaxed">
                      {goal.description}
                    </p>

                    <a
                      href={getWhatsAppUrl(
                        `Hello Naogaon Gold Gym! I want to ask about training for ${goal.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[46px] w-full items-center justify-between rounded-full border border-white/25 bg-[#0B0B0B]/80 backdrop-blur-sm px-5 py-3 font-sans text-xs font-bold tracking-[0.08em] uppercase text-[#F5F5F5] transition-colors duration-200 hover:border-[#E85046] hover:bg-[#E85046] hover:text-[#F5F5F5]"
                    >
                      <span>Inquire About {goal.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </KineticBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
