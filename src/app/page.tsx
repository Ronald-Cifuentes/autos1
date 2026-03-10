import { Hero } from '@/components/home/hero';
import { Benefits } from '@/components/home/benefits';
import { FeaturedVehicles } from '@/components/home/featured-vehicles';
import { Testimonials } from '@/components/home/testimonials';
import { CtaSection } from '@/components/home/cta-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <FeaturedVehicles />
      <Testimonials />
      <CtaSection />
    </>
  );
}
