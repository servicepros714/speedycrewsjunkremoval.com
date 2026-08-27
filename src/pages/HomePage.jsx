import Hero from '../components/Hero.jsx';
import TrustBar from '../components/TrustBar.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import Services from '../components/Services.jsx';
import Pricing from '../components/Pricing.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import BeforeAfter from '../components/BeforeAfter.jsx';
import Reviews from '../components/Reviews.jsx';
import About from '../components/About.jsx';
import FAQ from '../components/FAQ.jsx';
import FinalCTA from '../components/FinalCTA.jsx';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Services />
      <Pricing />
      <WhyChooseUs />
      <BeforeAfter />
      <Reviews />
      <About />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
