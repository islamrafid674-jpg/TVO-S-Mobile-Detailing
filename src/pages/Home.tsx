import Hero from '../components/Hero';
import Services from '../components/Services';
import Positioning from '../components/Positioning';
import Showcase from '../components/Showcase';
import WhyChooseUs from '../components/WhyChooseUs';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Positioning />
      <Showcase />
      <WhyChooseUs />
      <FinalCTA />
    </main>
  );
}
