import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'full';
  lightText?: boolean;
  className?: string;
}

export const BrandEmblem: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  }[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full rounded-tr-[4px] shadow-[0_10px_24px_rgba(74,24,48,0.28)] overflow-hidden ${sizeClasses} ${className}`}
      style={{
        background: 'linear-gradient(135deg, #C2477A 0%, #4A1830 100%)',
      }}
      aria-hidden="true"
    >
      {/* Brilho suave no canto superior esquerdo */}
      <span
        className="pointer-events-none absolute -top-2 -left-2 w-7 h-7 rounded-full opacity-55 blur-[2px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      {/* Contorno fino branco translúcido por dentro */}
      <span className="pointer-events-none absolute inset-[3px] rounded-full rounded-tr-[2px] border border-white/35" />

      {/* Ícone de traço branco representando Clínica de estética (perfil e folha botânica) */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-[56%] h-[56%] text-white"
      >
        {/* Traço delicado de folha botânica */}
        <path
          d="M8.5 22.5C8.5 14.5 14 9 21.5 8.5C21.5 16 16.5 21.5 8.5 22.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Nervura / perfil facial estilizado */}
        <path
          d="M19.5 10.5C21.8 12.2 22.8 14.4 22.2 16.2C21.7 17.5 23 18.2 23 19.2C23 20.1 21.8 20.6 21.2 21.5C20.6 22.4 21 23.8 19 24.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 22.5C12.5 19.5 15.8 15.8 18.5 11.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  lightText = false,
  className = '',
}) => {
  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <BrandEmblem size="sm" />
        <span
          className={`text-sm sm:text-base font-bold tracking-tight ${
            lightText ? 'text-white' : 'text-[#16181d]'
          }`}
        >
          Estética por Silvania Pinheiro
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <BrandEmblem size="md" />
      <div className="flex flex-col leading-tight">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight ${
            lightText ? 'text-white' : 'text-[#16181d]'
          }`}
        >
          Estética por Silvania Pinheiro
        </span>
        <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C2477A]">
          Clínica de estética
        </span>
      </div>
    </div>
  );
};
