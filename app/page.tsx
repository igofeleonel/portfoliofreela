"use client";

import type { Project } from "@/types/project";

import Header from "./_components/Header";
import HeroSection from "./_components/Hero-section";
import ServiceCardsCustom from "./_components/Service-cards-custom";
import { ProjectsServices } from "./_components/ProjectsServices";
import { Container } from "./_components/Container";
import FaqSection from "./_components/Faq-section";
import Howwework from "./_components/How-we-work";
import { ContactSection } from "./_components/ContactSection";
import AboutUs from "./_components/About-us";
import { ButtonTop } from "./_components/Button-fixed-for-top";
import WhatsAppButton from "./_components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] p-8">
      <Header />
      <HeroSection />
      <ServiceCardsCustom />
      <ProjectsServices />
      <Container children={undefined} />
      <AboutUs />
      <Howwework />
      <FaqSection />
      <ContactSection />
      <ButtonTop />
      <WhatsAppButton />
    </div>
  );
}
