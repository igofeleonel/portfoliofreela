"use client";

import Header from "./_components/Header";
import HeroSection from "./_components/Hero-section";
import ServiceCardsCustom from "./_components/Service-cards-custom";
import { ProjectsServices } from "./_components/ProjectsServices";
import AboutUs from "./_components/About-us";
import Howwework from "./_components/How-we-work";
import FaqSection from "./_components/Faq-section";
import { ContactSection } from "./_components/ContactSection";
import { ButtonTop } from "./_components/Button-fixed-for-top";
import WhatAppButton from "./_components/WhatsAppButton";
import WhatsAppButton from "./_components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] p-0">
      <Header />

      {/* Seções com id */}
      <section id="home">
        <HeroSection />
      </section>

      <section id="servicos">
        <ServiceCardsCustom />
      </section>

      <section id="portfolio">
        <ProjectsServices />
      </section>

      <section id="sobre">
        <AboutUs />
        <Howwework />
      </section>

      <section id="faq">
        <FaqSection />
      </section>

      <section id="contato">
        <ContactSection />
      </section>

      {/* Botões fixos */}
      <ButtonTop />
      <WhatsAppButton />
    </div>
  );
}
