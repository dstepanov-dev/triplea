'use client';

import { useCallback, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Partners from '@/components/Partners';
import Platforms from '@/components/Platforms';
import Engines from '@/components/Engines';
import Process from '@/components/Process';
import Portfolio from '@/components/Portfolio';
import Genres from '@/components/Genres';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <>
      <Header onContactClick={openContact} />
      <main id="top" className="relative">
        <Hero onContactClick={openContact} />
        <About />
        <Services />
        <Partners />
        <Platforms />
        <Engines />
        <Process />
        <Portfolio />
        <Genres />
        <Team />
        <Testimonials />
        <FAQ />
        <CTA onContactClick={openContact} />
      </main>
      <Footer onContactClick={openContact} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </>
  );
}
