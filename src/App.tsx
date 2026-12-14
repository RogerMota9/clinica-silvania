/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import {
  CinemaOpeningCurtain,
  CustomDesktopCursor,
  useLenisSmoothScroll,
} from './components/CinemaEffects';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection, FloatingActions, Footer } from './components/FinalCtaAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  useLenisSmoothScroll();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#16181d]">
      <CinemaOpeningCurtain />
      <CustomDesktopCursor />
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <HowItWorksSection />
        <AboutSection />
        <FaqSection />
        <ContactSection selectedService={selectedService} />
        <FinalCtaSection />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
