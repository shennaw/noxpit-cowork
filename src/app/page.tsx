import HeroCarousel from '@/components/home/HeroCarousel';
import StatsBar from '@/components/home/StatsBar';
import CategoriesSection from '@/components/home/CategoriesSection';
import BestSellersSection from '@/components/home/BestSellersSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import CtaBanner from '@/components/home/CtaBanner';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <StatsBar />
      <CategoriesSection />
      <BestSellersSection />
      <FeaturesSection />
      <CtaBanner />
    </>
  );
}
