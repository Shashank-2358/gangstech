import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import AboutPreviewSection from "../components/AboutPreviewSection";
import TestimonialsSection from "../components/TestimonialsSection";
import PortfolioGrid from "../components/PortfolioGrid";

const HomePage = () => (
  <>
    <HeroSection />
    <ServicesSection preview />
    <AboutPreviewSection />
    <TestimonialsSection />
    <PortfolioGrid preview />
  </>
);

export default HomePage;
