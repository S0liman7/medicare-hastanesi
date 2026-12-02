import { useDocumentTitle } from '@/lib/hooks';
import { CtaBand } from './CtaBand';
import { DoctorsCarousel } from './DoctorsCarousel';
import { FaqSection } from './FaqSection';
import { FeaturesBento } from './FeaturesBento';
import { Hero } from './Hero';
import { InsurersStrip } from './InsurersStrip';
import { LocationSection } from './LocationSection';
import { PolyclinicsSection } from './PolyclinicsSection';
import { StatsBand } from './StatsBand';

/** Public home page. Section ids match the menu anchors in app/navigation.ts. */
export function LandingPage() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <StatsBand />
      <PolyclinicsSection />
      <DoctorsCarousel />
      <FeaturesBento />
      <InsurersStrip />
      <FaqSection />
      <LocationSection />
      <CtaBand />
    </>
  );
}
