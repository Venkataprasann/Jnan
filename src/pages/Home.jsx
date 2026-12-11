import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import SplitShowcaseSection from '../components/SplitShowcaseSection';
import ServicesSection from '../components/ServicesSection';
import BuildTimelapseSection from '../components/BuildTimelapseSection';
import AboutSection from '../components/AboutSection';
import TechStackSection from '../components/TechStackSection';
import WhyUsSection from '../components/WhyUsSection';
import HowWeWorkSection from '../components/HowWeWorkSection';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import { useFadeIn } from '../hooks/useFadeIn';

export default function Home() {
  useFadeIn();

  useEffect(() => {
    document.title = 'Jnan-Vexa Technologies | Software Development Partner';
  }, []);

  return (
    <>
      <HeroSection />
      <SplitShowcaseSection />
      <ServicesSection />
      <BuildTimelapseSection />
      <AboutSection />
      <TechStackSection />
      <WhyUsSection />
      <HowWeWorkSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
