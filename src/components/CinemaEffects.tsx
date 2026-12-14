import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const useLenisSmoothScroll = () => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);
};

export const CinemaOpeningCurtain: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [done, setDone] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 950);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (done || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] flex overflow-hidden"
    >
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.78, delay: 0.12, ease: [0.77, 0, 0.175, 1] }}
        className="w-1/2 h-full bg-[#0b0c0f] border-r border-white/5 flex items-end justify-end p-8"
      />
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: '100%' }}
        transition={{ duration: 0.78, delay: 0.12, ease: [0.77, 0, 0.175, 1] }}
        className="w-1/2 h-full bg-[#4A1830] flex items-start justify-start p-8"
      />
    </div>
  );
};

export const CustomDesktopCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, select, textarea, summary'));
      setActive(interactive);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        const offset = active ? 22 : 16;
        ringRef.current.style.transform = `translate3d(${ringX - offset}px, ${ringY - offset}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, active]);

  if (prefersReducedMotion || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden lg:block">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
          active
            ? 'w-11 h-11 border-[#C2477A] bg-[#C2477A]/10'
            : 'w-8 h-8 border-[#C2477A]/55 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C2477A]"
      />
    </div>
  );
};

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const CurtainImage: React.FC<CurtainImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#FBEAF1]/50 ${className}`}>
      {imgError ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FBEAF1] to-white text-[#4A1830]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Estética por Silvania Pinheiro
          </span>
          <span className="mt-2 text-sm text-[#5b616e]">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      )}

      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: inView ? 0 : 1 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top' }}
          className="pointer-events-none absolute inset-0 bg-[#4A1830]/90"
        />
      )}
    </div>
  );
};

interface WordRevealTextProps {
  text: string;
  className?: string;
}

export const WordRevealText: React.FC<WordRevealTextProps> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: inView ? 1 : 0.25 }}
          transition={{
            duration: 0.35,
            delay: Math.min(idx * 0.025, 0.75),
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
};
