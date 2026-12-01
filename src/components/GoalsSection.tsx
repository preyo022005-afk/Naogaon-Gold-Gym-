import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Flame, Dumbbell, Compass } from 'lucide-react';
import { FITNESS_GOALS, getWhatsAppUrl } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

const GOAL_ICONS = [Flame, Dumbbell, Compass];

export function GoalsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.goals-head-reveal',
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

      gsap.fromTo(
        '.goal-panel',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.goal-text-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="goals"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <p className="goals-head-reveal font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
            03 · Train For Your Goal
          </p>
          <h2 className="goals-head-reveal mt-3 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[0.9] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
            Three Disciplines. <span className="text-[#E94B4B]">One Roof.</span>
          </h2>
          <p className="goals-head-reveal mx-auto mt-4 max-w-lg text-sm sm:text-base text-[#999999]">
            Choose your training focus and move at your own pace with dedicated trainer guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {FITNESS_GOALS.map((goal, idx) => {
            const Icon = GOAL_ICONS[idx] || Flame;
            return (
              <article
                key={goal.id}
                className="goal-panel group relative flex min-h-[360px] sm:min-h-[430px] lg:min-h-[470px] flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#151515] p-6 sm:p-8 transition-colors duration-300 hover:border-[#E94B4B]/60"
              >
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
                  <span className="goal-text-reveal font-display text-5xl sm:text-6xl font-bold leading-none text-[#E94B4B] tabular-nums">
                    {goal.index}
                  </span>
                  <div className="goal-text-reveal flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B0B0B]/75 backdrop-blur-sm text-[#E94B4B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="goal-text-reveal font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F3EF] uppercase leading-[0.95] break-words">
                    {goal.index} — {goal.title}
                  </h3>
                  <p className="goal-text-reveal mt-3 text-sm sm:text-base text-[#F5F3EF]/80 leading-relaxed">
                    {goal.description}
                  </p>

                  <a
                    href={getWhatsAppUrl(
                      `Hello Naogaon Gold Gym! I want to ask about training for ${goal.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="goal-text-reveal mt-6 inline-flex min-h-[46px] w-full items-center justify-between rounded-full border border-white/25 bg-[#0B0B0B]/80 backdrop-blur-sm px-5 py-3 font-editorial text-xs font-semibold tracking-wider uppercase text-[#F5F3EF] transition-colors duration-200 hover:border-[#E94B4B] hover:bg-[#E94B4B] hover:text-[#F5F3EF]"
                  >
                    <span>Inquire About {goal.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
