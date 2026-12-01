import { useRef } from 'react';
import { GYM_INFO, getWhatsAppUrl } from '../data/gymData';
import { KineticBlock, useInViewOnce } from './KineticText';

export function FinalCtaAndFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const inView = useInViewOnce(footerRef, '0px 0px -20px 0px');

  return (
    <footer ref={footerRef} className="border-t border-white/10 bg-[#0B0B0B] text-[#F5F5F5] py-12 lg:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <KineticBlock visible={inView} delayMs={40}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 flex items-start gap-4">
              <img
                src={GYM_INFO.logoSrc}
                alt="Naogaon Gold Gym Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold tracking-wide text-[#F5F5F5] uppercase">
                  Naogaon Gold Gym
                </p>
                <p className="mt-1 font-editorial text-xs uppercase tracking-[0.14em] text-[#E85046] font-semibold">
                  {GYM_INFO.tagline}
                </p>
                <p className="mt-2 max-w-sm text-sm text-[#A1A1AA] break-words">
                  {GYM_INFO.address}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-editorial text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                Sections
              </p>
              <ul className="space-y-2 text-[#D4D4D8]">
                <li>
                  <a href="#about" className="hover:text-[#E85046] transition-colors">
                    About The Gym
                  </a>
                </li>
                <li>
                  <a href="#facilities" className="hover:text-[#E85046] transition-colors">
                    Facilities &amp; Services
                  </a>
                </li>
                <li>
                  <a href="#goals" className="hover:text-[#E85046] transition-colors">
                    Train For Your Goal
                  </a>
                </li>
                <li>
                  <a href="#equipment-3d" className="hover:text-[#E85046] transition-colors">
                    3D Equipment
                  </a>
                </li>
                <li>
                  <a href="#membership" className="hover:text-[#E85046] transition-colors">
                    Membership &amp; Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm min-w-0">
              <p className="font-editorial text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                Direct Contact
              </p>
              <p className="text-[#D4D4D8] tabular-nums">
                Phone:{' '}
                <a href={GYM_INFO.phoneHref} className="font-editorial text-[#F5F5F5] hover:text-[#E85046]">
                  {GYM_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-[#D4D4D8] tabular-nums">
                WhatsApp:{' '}
                <a
                  href={getWhatsAppUrl('Hello Naogaon Gold Gym!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial text-[#F5F5F5] hover:text-[#E85046]"
                >
                  {GYM_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="text-[#D4D4D8]">
                Email:{' '}
                <a href={GYM_INFO.emailHref} className="text-[#F5F5F5] hover:text-[#E85046] break-all">
                  {GYM_INFO.email}
                </a>
              </p>
              <p className="pt-2 font-editorial text-xs tracking-[0.12em] text-[#A1A1AA] uppercase tabular-nums">
                {GYM_INFO.hoursOpen} · {GYM_INFO.hoursClosed}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA] text-center sm:text-left">
            <p>© {new Date().getFullYear()} Naogaon Gold Gym. All rights reserved.</p>
            <p className="font-editorial tracking-[0.12em] uppercase">
              Time Square Building · 4th Floor · Arazi Naogaon
            </p>
          </div>
        </KineticBlock>
      </div>
    </footer>
  );
}
