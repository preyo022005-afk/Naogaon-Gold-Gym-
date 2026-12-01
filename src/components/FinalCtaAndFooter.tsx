import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GYM_INFO, getWhatsAppUrl } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export function FinalCtaAndFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !footerRef.current) return;

    const ctx = gsap.context(() => {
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
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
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
  );
}
