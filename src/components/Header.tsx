import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-black/8 shadow-[0_6px_24px_rgba(11,12,15,0.06)]'
          : 'bg-[#0b0c0f]/45 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line) */}
        <a
          href="#topo"
          className="focus-visible:outline-none whitespace-nowrap shrink-0"
          aria-label="Estética por Silvania Pinheiro — Ir para o topo"
        >
          <BrandLogo variant="header" lightText={!scrolled} />
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Navegação principal"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            scrolled ? 'text-[#5b616e]' : 'text-white/85'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C2477A] after:transition-[width] after:duration-200 hover:after:w-full ${
                scrolled ? 'hover:text-[#16181d]' : 'hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C2477A] hover:bg-[#a93a68] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-[0_8px_20px_rgba(194,71,122,0.28)]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl transition-colors ${
              scrolled
                ? 'text-[#16181d] hover:bg-black/5'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-black/10 px-4 py-4 shadow-lg">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-sm font-semibold text-[#16181d] hover:bg-[#FBEAF1] hover:text-[#4A1830] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C2477A] text-white text-sm font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
