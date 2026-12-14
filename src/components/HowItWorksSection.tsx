import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/clinicData';

export const HowItWorksSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="como-funciona-titulo"
      className="py-20 sm:py-28 bg-[#0b0c0f] text-white relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-[240px] rounded-full bg-[#C2477A]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Atendimento
          </p>
          <h2
            id="como-funciona-titulo"
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white [text-wrap:balance]"
          >
            Como funciona
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/78 leading-relaxed">
            Nossa clínica oferece uma variedade de tratamentos estéticos.
          </p>
        </div>

        {/* 3 steps connected by a line */}
        <div className="mt-14 relative">
          {/* Horizontal connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-[#C2477A]/30 via-[#C2477A] to-[#C2477A]/30"
          />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col items-start p-7 rounded-[20px] bg-white/[0.04] border border-white/10"
              >
                <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#C2477A] to-[#4A1830] border border-white/25 flex items-center justify-center shadow-[0_10px_28px_rgba(194,71,122,0.3)]">
                  <span className="text-sm font-extrabold tabular-nums text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
