import HeaderNav from '@/app/components/HeaderNav';
import HeroSection from '@/app/components/HeroSection';
import DestinationExplorer from '@/app/components/DestinationExplorer';
import JourneyShowcase from '@/app/components/JourneyShowcase';
import InsightGrid from '@/app/components/InsightGrid';
import PlanChecklist from '@/app/components/PlanChecklist';
import FaqSection from '@/app/components/FaqSection';
import SiteFooter from '@/app/components/SiteFooter';

export default function HomePage() {
  return (
    <div>
      <HeaderNav />
      <main>
        <HeroSection />
        <DestinationExplorer />
        <JourneyShowcase />
        <InsightGrid />
        <PlanChecklist />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
