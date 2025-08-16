import Header from "./_components/Header";
import HeroSection from "./_components/Hero-section";
import ServiceCardsCustom from "./_components/Service-cards-custom";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />
      <HeroSection />
      <ServiceCardsCustom />
    </div>
  );
}
