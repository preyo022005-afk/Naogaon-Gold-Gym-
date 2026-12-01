import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { GYM_INFO, getWhatsAppUrl } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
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

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-[#F5F3EF] border-t border-white/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="contact-reveal font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
              07 · Location &amp; Contact
            </p>
            <h2 className="contact-reveal mt-3 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Visit <span className="text-[#E94B4B]">Time Square Building.</span>
            </h2>
          </div>
          <p className="contact-reveal max-w-md text-sm sm:text-base text-[#999999]">
            Call, message on WhatsApp, email, or visit the 4th floor in Arazi Naogaon during opening
            hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Verified Business Information */}
          <div className="contact-reveal lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/12 bg-[#151515] p-5 sm:p-8">
            <div className="divide-y divide-white/10">
              <div className="pb-5">
                <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#E94B4B] flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Address
                </p>
                <p className="mt-2 text-sm sm:text-lg font-medium text-[#F5F3EF] break-words">
                  {GYM_INFO.address}
                </p>
              </div>

              <div className="py-5">
                <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#E94B4B] flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Phone &amp; WhatsApp
                </p>
                <p className="mt-2 text-base sm:text-lg font-semibold text-[#F5F3EF] tabular-nums">
                  {GYM_INFO.phoneDisplay}
                </p>
                <p className="mt-0.5 font-editorial text-xs text-[#999999] tabular-nums">
                  WhatsApp: {GYM_INFO.whatsappDisplay}
                </p>
              </div>

              <div className="py-5">
                <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#E94B4B] flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Email
                </p>
                <a
                  href={GYM_INFO.emailHref}
                  className="mt-2 inline-block text-sm sm:text-lg font-medium text-[#F5F3EF] hover:text-[#E94B4B] transition-colors break-all"
                >
                  {GYM_INFO.email}
                </a>
              </div>

              <div className="pt-5">
                <p className="font-editorial text-xs font-semibold uppercase tracking-widest text-[#E94B4B] flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Opening Hours
                </p>
                <p className="mt-2 text-base sm:text-lg font-semibold text-[#F5F3EF] tabular-nums">
                  {GYM_INFO.hoursOpen}
                </p>
                <p className="mt-0.5 text-sm text-[#999999]">{GYM_INFO.hoursClosed}.</p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 pt-5 border-t border-white/10">
              <a
                href={GYM_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F5F3EF] px-3 py-3 font-editorial text-xs font-bold uppercase tracking-wider text-[#0B0B0B] hover:bg-[#E94B4B] hover:text-[#F5F3EF] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl('Hello Naogaon Gold Gym! I would like to inquire about joining.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#E94B4B] px-3 py-3 font-editorial text-xs font-bold uppercase tracking-wider text-[#F5F3EF] hover:bg-[#F5F3EF] hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={GYM_INFO.emailHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-3 font-editorial text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] hover:border-[#E94B4B] hover:text-[#E94B4B] transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Email
              </a>
              <a
                href={GYM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-3 font-editorial text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] hover:border-[#E94B4B] hover:text-[#E94B4B] transition-colors whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>

          {/* Right: Deferred Google Map Embed */}
          <div
            ref={mapContainerRef}
            className="lg:col-span-7 flex flex-col rounded-xl border border-white/12 bg-[#0B0B0B] overflow-hidden min-h-[320px] lg:min-h-[460px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 sm:px-5 py-3 bg-white/[0.03]">
              <span className="font-editorial text-xs uppercase tracking-wider text-[#F5F3EF]/85">
                Time Square Building · Arazi Naogaon
              </span>
              <a
                href={GYM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-editorial text-xs font-semibold uppercase tracking-wider text-[#E94B4B] hover:underline whitespace-nowrap"
              >
                Open Google Maps
              </a>
            </div>
            {shouldLoadMap ? (
              <iframe
                title="Naogaon Gold Gym Location Map"
                src={GYM_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] sm:h-full min-h-[300px] w-full flex-1 border-0 saturate-110"
              />
            ) : (
              <div className="flex flex-1 min-h-[300px] items-center justify-center bg-[#0B0B0B] text-xs font-editorial text-[#999999]">
                Loading map...
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
