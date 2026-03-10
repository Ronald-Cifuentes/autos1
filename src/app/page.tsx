import { Hero } from '@/components/home/hero';
import { Benefits } from '@/components/home/benefits';
import { FeaturedVehicles } from '@/components/home/featured-vehicles';
import { Testimonials } from '@/components/home/testimonials';
import { CtaSection } from '@/components/home/cta-section';
import { getFeaturedVehicles, getBrands } from '@/lib/data/vehicle-source';

export default async function HomePage() {
  const [featuredVehicles, brands] = await Promise.all([
    getFeaturedVehicles(6),
    getBrands(),
  ]);

  return (
    <>
      <Hero brands={brands} />
      <Benefits />
      <FeaturedVehicles vehicles={featuredVehicles} />
      <Testimonials />
      <CtaSection />
    </>
  );
}
