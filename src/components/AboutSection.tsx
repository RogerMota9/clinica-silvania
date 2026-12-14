import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_PILLARS, ABOUT_TEXT, CLINIC_INFO } from '../data/clinicData';
import { BrandEmblem } from './BrandLogo';
import { CurtainImage, WordRevealText } from './CinemaEffects';

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="sobre" className="py-20 sm:py-28 bg-[#FBEAF1] text-[#16181d]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Large photo + floating leaf emblem + official clinic banner */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative flex-1 min-h-[340px] rounded-[20px] overflow-visible">
              <CurtainImage
                src="/src/assets/images/service_facial_1797250796615.jpg"
                alt="Ambiente de cuidados estéticos na clínica Estética por Silvania Pinheiro"
                className="w-full h-full min-h-[340px] rounded-[20px] shadow-[0_20px_50px_rgba(74,24,48,0.14)]"
              />

              {/* Floating leaf emblem at corner */}
              <div className="absolute -bottom-4 -right-3 sm:right-5 z-20 p-2 rounded-2xl bg-white shadow-[0_12px_30px_rgba(74,24,48,0.18)] border border-[#C2477A]/15">
                <BrandEmblem size="lg" />
              </div>
            </div>

            {/* Official Silvânia Pinheiro brand banner */}
            <div className="rounded-[18px] overflow-hidden bg-[#0b0c0f] border border-[#4A1830]/20 shadow-[0_14px_34px_rgba(11,12,15,0.12)]">
              <img
                src={CLINIC_INFO.bannerImage}
                alt="Identidade visual oficial Silvânia Pinheiro Beleza & Estética"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right column: Title + word-by-word illuminated welcome text */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
              Sobre nós
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#16181d] [text-wrap:balance]">
              Estética por Silvania Pinheiro
            </h2>

            <WordRevealText
              text={ABOUT_TEXT}
              className="mt-7 text-xl sm:text-2xl lg:text-[26px] font-semibold leading-[1.45] tracking-[-0.015em] text-[#16181d]"
            />

            <p className="mt-6 text-sm sm:text-base text-[#5b616e] leading-relaxed max-w-2xl">
              Atendimento individualizado em Fortaleza, CE, unindo técnica, atenção aos detalhes e conforto em cada sessão.
            </p>
          </div>
        </div>

        {/* 3 numbered pillars */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-7 rounded-[20px] bg-white border border-[#C2477A]/14 shadow-[0_10px_28px_rgba(74,24,48,0.05)]"
            >
              <span className="text-xs font-bold tabular-nums text-[#C2477A]">
                {pillar.number}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[#16181d]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#5b616e] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
