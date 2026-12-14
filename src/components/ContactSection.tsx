import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { ALL_SERVICE_NAMES, CLINIC_INFO } from '../data/clinicData';

interface ContactSectionProps {
  selectedService: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedService }) => {
  const [name, setName] = useState('');
  const [service, setService] = useState(selectedService || ALL_SERVICE_NAMES[0]);
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setPreparedLink(null);
    }
  }, [selectedService]);

  const handlePrepareMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedQuestion = question.trim();

    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome.');
      setPreparedLink(null);
      return;
    }

    if (!service) {
      setError('Por favor, selecione o serviço de seu interesse.');
      setPreparedLink(null);
      return;
    }

    if (trimmedQuestion.length < 5) {
      setError('Por favor, descreva brevemente sua dúvida ou interesse.');
      setPreparedLink(null);
      return;
    }

    setError('');
    const message = `Olá, Silvania! Meu nome é ${trimmedName}. Tenho interesse em: ${service}. Minha dúvida: ${trimmedQuestion}`;
    setPreparedLink(`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`);
  };

  return (
    <section id="contato" className="py-20 sm:py-28 bg-[#FBEAF1]/45">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Onde estamos
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#16181d] [text-wrap:balance]">
            Fale conosco
          </h2>
          <p className="mt-4 text-base text-[#5b616e] leading-relaxed">
            Por favor, deixe sua dúvida, nome e o serviço de seu interesse. Assim que possível, entrarei em contato.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Contact info + Quick inquiry + Direct buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="p-6 sm:p-8 rounded-[20px] bg-white border border-black/8 shadow-[0_10px_30px_rgba(11,12,15,0.04)]">
              <ul className="space-y-4">
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C2477A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5b616e]">
                      Endereço
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-[#16181d]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C2477A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5b616e]">
                      Telefone e WhatsApp
                    </p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="mt-0.5 inline-block text-sm sm:text-base font-semibold tabular-nums text-[#16181d] hover:text-[#C2477A] transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C2477A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5b616e]">
                      E-mail
                    </p>
                    <a
                      href={CLINIC_INFO.emailHref}
                      className="mt-0.5 inline-block text-sm sm:text-base font-medium text-[#16181d] hover:text-[#C2477A] transition-colors break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Share2 className="w-5 h-5 text-[#C2477A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5b616e]">
                      Redes sociais
                    </p>
                    <a
                      href={CLINIC_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#16181d] hover:text-[#C2477A] transition-colors"
                    >
                      <span>Facebook oficial</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>

              <div className="my-6 h-px bg-black/8" />

              {/* Quick inquiry form */}
              <form onSubmit={handlePrepareMessage} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contato-nome"
                      className="block text-xs font-semibold text-[#16181d] mb-1.5"
                    >
                      Seu nome
                    </label>
                    <input
                      id="contato-nome"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setPreparedLink(null);
                      }}
                      placeholder="Digite seu nome"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 bg-white text-sm text-[#16181d] placeholder:text-[#5b616e]/65 focus:border-[#C2477A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contato-servico"
                      className="block text-xs font-semibold text-[#16181d] mb-1.5"
                    >
                      Serviço de interesse
                    </label>
                    <select
                      id="contato-servico"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        setPreparedLink(null);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 bg-white text-sm text-[#16181d] focus:border-[#C2477A] focus:outline-none"
                    >
                      {ALL_SERVICE_NAMES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contato-duvida"
                    className="block text-xs font-semibold text-[#16181d] mb-1.5"
                  >
                    Sua dúvida
                  </label>
                  <textarea
                    id="contato-duvida"
                    rows={3}
                    value={question}
                    onChange={(e) => {
                      setQuestion(e.target.value);
                      setPreparedLink(null);
                    }}
                    placeholder="Conte qual procedimento procura ou deixe sua dúvida"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 bg-white text-sm text-[#16181d] placeholder:text-[#5b616e]/65 focus:border-[#C2477A] focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#4A1830] bg-[#FBEAF1] px-3 py-2 rounded-lg">
                    {error}
                  </p>
                )}

                {preparedLink ? (
                  <div className="p-4 rounded-xl bg-[#FBEAF1] border border-[#C2477A]/25 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#4A1830]">
                      <CheckCircle2 className="w-4 h-4 text-[#C2477A] shrink-0" aria-hidden="true" />
                      <span>Mensagem pronta para envio</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2477A] hover:bg-[#a93a68] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Enviar pelo WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
                          `Interesse em ${service}`
                        )}&body=${encodeURIComponent(
                          `Nome: ${name}\nServiço: ${service}\nDúvida: ${question}`
                        )}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-black/12 text-[#16181d] text-xs sm:text-sm font-semibold whitespace-nowrap hover:border-[#C2477A] transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#C2477A]" aria-hidden="true" />
                        <span>Enviar por e-mail</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C2477A] hover:bg-[#a93a68] text-white text-sm font-semibold whitespace-nowrap transition-colors shadow-[0_10px_24px_rgba(194,71,122,0.25)]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Preparar mensagem para WhatsApp</span>
                  </button>
                )}
              </form>
            </div>

            {/* Direct contact buttons matching hero */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C2477A] hover:bg-[#a93a68] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-black/12 hover:border-[#C2477A] text-[#16181d] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C2477A] shrink-0" aria-hidden="true" />
                <span>Ligar agora</span>
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-black/12 hover:border-[#C2477A] text-[#16181d] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C2477A] shrink-0" aria-hidden="true" />
                <span>Enviar e-mail</span>
              </a>
            </div>
          </div>

          {/* Right column: Google Maps embed */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[360px] rounded-[20px] overflow-hidden border border-black/10 bg-white shadow-[0_12px_36px_rgba(11,12,15,0.06)]">
              <iframe
                title="Mapa da clínica Estética por Silvania Pinheiro em Fortaleza, CE"
                src={CLINIC_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-[#5b616e]">
                {CLINIC_INFO.addressFormatted}
              </span>
              <a
                href={CLINIC_INFO.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2477A] hover:text-[#4A1830] whitespace-nowrap transition-colors"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
