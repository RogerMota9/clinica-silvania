import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden text-white">
      {/* Background photo */}
      <img
        src="/src/assets/images/service_skincare_1797250794893.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay from dark (#4A1830) to primary (#C2477A) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-92"
        style={{
          background: 'linear-gradient(125deg, #4A1830 0%, #6d2446 48%, #C2477A 100%)',
        }}
      />

      <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FBEAF1]/90">
          Estética por Silvania Pinheiro
        </p>

        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white [text-wrap:balance]">
          Entre em contato
        </h2>

        <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
          Para obter mais informações sobre nossos tratamentos estéticos, entre em contato conosco.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-[#4A1830] hover:bg-[#FBEAF1] text-sm sm:text-base font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(11,12,15,0.24)]"
          >
            <MessageCircle className="w-4 h-4 text-[#C2477A] shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#0b0c0f]/35 hover:bg-[#0b0c0f]/55 border border-white/25 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ligar agora</span>
          </a>

          <a
            href={CLINIC_INFO.emailHref}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-transparent hover:bg-white/12 border border-white/25 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Enviar e-mail</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b0c0f] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Giant Cinema Brand Wordmark */}
        <div className="pb-12 border-b border-white/10">
          <p className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7.8vw,6.25rem)] leading-[0.95] tracking-tight text-white/92">
            Silvania Pinheiro
          </p>
        </div>

        <div className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <BrandLogo variant="full" lightText />

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/75"
          >
            <a href="#servicos" className="hover:text-white transition-colors whitespace-nowrap">
              Serviços
            </a>
            <a href="#sobre" className="hover:text-white transition-colors whitespace-nowrap">
              Sobre
            </a>
            <a href="#duvidas" className="hover:text-white transition-colors whitespace-nowrap">
              Dúvidas
            </a>
            <a href="#contato" className="hover:text-white transition-colors whitespace-nowrap">
              Contato
            </a>
            <a
              href={CLINIC_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2477A] transition-colors whitespace-nowrap"
            >
              Facebook
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-white/60">
          <p>© 2026 Estética por Silvania Pinheiro. Todos os direitos reservados.</p>
          <p>Fortaleza, CE</p>
        </div>
      </div>
    </footer>
  );
};

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          className="w-11 h-11 rounded-full bg-white text-[#16181d] border border-black/12 shadow-[0_8px_24px_rgba(11,12,15,0.14)] flex items-center justify-center hover:bg-[#FBEAF1] hover:text-[#4A1830] transition-colors"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Round floating WhatsApp button on mobile */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="md:hidden w-12 h-12 rounded-full bg-[#C2477A] text-white shadow-[0_10px_28px_rgba(194,71,122,0.42)] flex items-center justify-center hover:bg-[#a93a68] transition-colors"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
};
