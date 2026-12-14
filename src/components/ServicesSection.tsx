import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_INFO, FEATURED_SERVICES, SERVICE_CATALOG } from '../data/clinicData';
import { CurtainImage } from './CinemaEffects';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeTab, setActiveTab] = useState<'beleza' | 'facial' | 'corporal'>('facial');
  const prefersReducedMotion = useReducedMotion();

  const activeCategory =
    SERVICE_CATALOG.find((c) => c.id === activeTab) || SERVICE_CATALOG[0];

  const handleChooseProtocol = (serviceName: string) => {
    onSelectService(serviceName);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="servicos" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header block */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            O que fazemos
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#16181d] [text-wrap:balance]">
            Nossos serviços
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5b616e] leading-relaxed">
            Protocolos desenvolvidos para realçar sua beleza, cuidar da pele e promover uma aparência mais jovem e saudável.
          </p>
        </div>

        {/* 4 numbered service cards (01 to 04) */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_SERVICES.map((service, index) => (
            <motion.article
              key={service.number}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col rounded-[20px] bg-white border border-black/8 overflow-hidden shadow-[0_8px_30px_rgba(11,12,15,0.04)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(74,24,48,0.1)] transition-all duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <CurtainImage
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5b616e]">
                  <span className="font-bold tabular-nums text-[#C2477A]">{service.number}</span>
                  <span>{service.category}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold tracking-tight text-[#16181d] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm text-[#5b616e] leading-relaxed flex-1">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleChooseProtocol(service.title)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2477A] hover:text-[#4A1830] transition-colors self-start whitespace-nowrap"
                >
                  <span>Solicitar atendimento</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Modern interactive specialties catalog inspired by reference layout */}
        <div className="mt-20 pt-16 border-t border-black/8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
                Especialidades da clínica
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#16181d]">
                Cuidados personalizados para cada necessidade
              </h3>
            </div>

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Categorias de procedimentos"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#FBEAF1]/75 border border-[#C2477A]/15 self-start"
            >
              {SERVICE_CATALOG.map((cat) => {
                const isActive = cat.id === activeTab;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'bg-[#C2477A] text-white shadow-[0_6px_16px_rgba(194,71,122,0.28)]'
                        : 'text-[#4A1830] hover:bg-white/70'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base text-[#5b616e] max-w-2xl">
            {activeCategory.summary}
          </p>

          <div
            role="tabpanel"
            aria-label={activeCategory.label}
            className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {activeCategory.items.map((item, idx) => (
              <div
                key={item.name}
                className="flex flex-col justify-between p-6 rounded-[18px] bg-white border border-black/8 hover:border-[#C2477A]/40 hover:-translate-y-1 transition-all duration-200 shadow-[0_6px_22px_rgba(11,12,15,0.03)]"
              >
                <div>
                  <span className="text-xs font-bold tabular-nums text-[#C2477A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="mt-2 text-base sm:text-lg font-bold tracking-tight text-[#16181d]">
                    {item.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#5b616e] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleChooseProtocol(item.name)}
                    className="text-xs font-semibold text-[#16181d] hover:text-[#C2477A] transition-colors whitespace-nowrap"
                  >
                    Tirar dúvida
                  </button>
                  <a
                    href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                      `Olá! Gostaria de informações sobre ${item.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2477A] hover:text-[#4A1830] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Agendar</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm font-medium text-[#5b616e]">
            E muitos outros serviços para cuidar da sua beleza e autoestima.
          </p>
        </div>
      </div>
    </section>
  );
};
