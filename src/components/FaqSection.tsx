import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Dúvidas
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#16181d] [text-wrap:balance]">
            Perguntas frequentes
          </h2>
        </div>

        <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left group"
                >
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#16181d] group-hover:text-[#C2477A] transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#C2477A] text-white'
                        : 'bg-[#FBEAF1] text-[#4A1830] group-hover:bg-[#C2477A]/15'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-12 text-sm sm:text-base text-[#5b616e] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
