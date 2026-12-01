import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { GYM_INFO, getWhatsAppUrl } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export function FinalCtaAndFooter() {
  const ctaRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (ctaRef.current) {
        gsap.fromTo(
          '.cta-reveal',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (footerRef.current) {
        gsap.fromTo(
          '.footer-reveal',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 08 — DARK CAMPAIGN CLOSING CTA */}
      <section
        ref={ctaRef}
        className="relative overflow-hidden border-t border-white/10 bg-[#0B0B0B] text-[#F5F3EF] py-20 sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(233, 75, 75, 0.16) 0%, rgba(11, 11, 11, 0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 text-center">
          <p className="cta-reveal font-editorial text-xs sm:text-sm font-semibold tracking-[0.24em] text-[#999999] uppercase">
            {GYM_INFO.tagline}
          </p>

          <h2 className="cta-reveal mx-auto mt-4 sm:mt-5 max-w-5xl font-display text-[clamp(2.8rem,9vw,6.75rem)] font-bold leading-[0.9] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
            Your Fitness Journey <span className="text-[#E94B4B]">Starts Here.</span>
          </h2>

          <div className="cta-reveal mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href={getWhatsAppUrl(
                'Hello Naogaon Gold Gym! I am ready to join and would like admission details.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#E94B4B] px-8 py-4 font-editorial text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F5F3EF] transition-colors duration-200 hover:bg-[#F5F3EF] hover:text-[#0B0B0B] whitespace-nowrap"
            >
              Join Naogaon Gold Gym
              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#membership"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-8 py-4 font-editorial text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#F5F3EF] transition-colors hover:border-[#E94B4B] hover:text-[#E94B4B] whitespace-nowrap"
            >
              View Membership Plans
            </a>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer ref={footerRef} className="border-t border-white/10 bg-[#0B0B0B] text-[#F5F3EF] py-12 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
          <div className="footer-reveal grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 flex items-start gap-4">
              <img
                src={GYM_INFO.logoSrc}
                alt="Naogaon Gold Gym Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold tracking-wide text-[#F5F3EF] uppercase">
                  Naogaon Gold Gym
                </p>
                <p className="mt-1 font-editorial text-xs uppercase tracking-wider text-[#E94B4B] font-semibold">
                  {GYM_INFO.tagline}
                </p>
                <p className="mt-2 max-w-sm text-sm text-[#999999] break-words">
                  {GYM_INFO.address}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#999999]">
                Sections
              </p>
              <ul className="space-y-2 text-[#F5F3EF]/80">
                <li>
                  <a href="#about" className="hover:text-[#E94B4B] transition-colors">
                    About The Gym
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-[#E94B4B] transition-colors">
                    Facilities &amp; Services
                  </a>
                </li>
                <li>
                  <a href="#goals" className="hover:text-[#E94B4B] transition-colors">
                    Train For Your Goal
                  </a>
                </li>
                <li>
                  <a href="#equipment-3d" className="hover:text-[#E94B4B] transition-colors">
                    3D Equipment
                  </a>
                </li>
                <li>
                  <a href="#membership" className="hover:text-[#E94B4B] transition-colors">
                    Membership &amp; Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm min-w-0">
              <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#999999]">
                Direct Contact
              </p>
              <p className="text-[#F5F3EF]/80 tabular-nums">
                Phone:{' '}
                <a href={GYM_INFO.phoneHref} className="text-[#F5F3EF] hover:text-[#E94B4B]">
                  {GYM_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-[#F5F3EF]/80 tabular-nums">
                WhatsApp:{' '}
                <a
                  href={getWhatsAppUrl('Hello Naogaon Gold Gym!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F3EF] hover:text-[#E94B4B]"
                >
                  {GYM_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="text-[#F5F3EF]/80">
                Email:{' '}
                <a href={GYM_INFO.emailHref} className="text-[#F5F3EF] hover:text-[#E94B4B] break-all">
                  {GYM_INFO.email}
                </a>
              </p>
              <p className="pt-2 font-editorial text-xs text-[#999999] tabular-nums">
                {GYM_INFO.hoursOpen} · {GYM_INFO.hoursClosed}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#999999] text-center sm:text-left">
            <p>© {new Date().getFullYear()} Naogaon Gold Gym. All rights reserved.</p>
            <p className="font-editorial">Time Square Building · 4th Floor · Arazi Naogaon</p>
          </div>
        </div>
      </footer>
    </>
  );
}
