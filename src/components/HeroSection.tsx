import React, { useRef } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, FEATURED_SERVICES } from '../data/clinicData';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 0.2]);

  return (
    <>
      <section
        id="topo"
        ref={heroRef}
        className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center overflow-hidden bg-gradient-to-b from-[#4A1830] via-[#2b0f1e] to-[#0b0c0f] text-white"
      >
        {/* Architectural grid background */}
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

        {/* Blurred color orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#C2477A]/28 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[#C2477A]/18 blur-[130px]"
        />

        {/* Background photo with slow zoom + scroll zoom */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scale: bgScale, opacity: bgOpacity }}
          className="pointer-events-none absolute inset-0 opacity-40"
        >
          <img
            src={CLINIC_INFO.heroImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover animate-hero-zoom"
          />
        </motion.div>

        {/* Protective dark scrim for WCAG contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0c0f]/88 via-[#4A1830]/72 to-[#0b0c0f]/75"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Hero proposition & CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#FBEAF1]/90">
                Estética avançada em Fortaleza, CE
              </p>

              <h1 className="mt-4 text-[clamp(2.35rem,4.8vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance] max-w-2xl">
                Aparência mais jovem,{' '}
                <span className="font-[family-name:var(--font-display)] font-normal tracking-normal text-[#FBEAF1]">
                  beleza e bem-estar
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                A Estética por Silvania Pinheiro oferece tratamentos para você sentir-se bem consigo mesmo.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#C2477A] hover:bg-[#ad3c6b] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_32px_rgba(194,71,122,0.35)]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors backdrop-blur-sm"
                >
                  <Phone className="w-4 h-4 text-[#FBEAF1] shrink-0" aria-hidden="true" />
                  <span>Ligar agora</span>
                </a>

                <a
                  href={CLINIC_INFO.emailHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-transparent hover:bg-white/10 border border-white/18 text-white/90 hover:text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FBEAF1] shrink-0" aria-hidden="true" />
                  <span>Enviar e-mail</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/70">
                <span>{CLINIC_INFO.addressFormatted}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </div>
            </div>

            {/* Right column: Glass card with emblem + 4 featured services */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <BrandLogo variant="full" lightText />

                <div className="my-5 h-px bg-white/12" />

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBEAF1]/75 mb-3">
                  Principais atendimentos
                </p>

                <ul className="divide-y divide-white/10">
                  {FEATURED_SERVICES.map((service) => (
                    <li key={service.number}>
                      <a
                        href="#servicos"
                        className="group py-3.5 flex items-center justify-between gap-4 text-left transition-colors"
                      >
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="text-xs font-bold tabular-nums text-[#C2477A]">
                            {service.number}
                          </span>
                          <span className="text-sm sm:text-[15px] font-semibold text-white/92 group-hover:text-white transition-colors truncate">
                            {service.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-white/45 group-hover:text-[#C2477A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Primary color marquee band */}
      <div className="bg-[#C2477A] text-white py-3.5 overflow-hidden border-y border-white/15">
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 shrink-0">
              {FEATURED_SERVICES.map((service) => (
                <React.Fragment key={`${dup}-${service.number}`}>
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] whitespace-nowrap">
                    {service.title}
                  </span>
                  <span className="text-white/60 text-sm" aria-hidden="true">
                    ·
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
