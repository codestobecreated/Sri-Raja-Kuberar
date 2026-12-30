import { AnnadhanamSection } from './AnnadhanamSection';
import { FeaturedPoojas } from './FeaturedPoojas';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
import { LiveSection } from './LiveSection';
import { MobileBar } from './MobileBar';
import { ProductsSection } from './ProductsSection';
import { QuickLinks } from './QuickLinks';
import { QuoteBanner } from './QuoteBanner';
import { ReviewsSection } from './ReviewsSection';
import { ServicesSection } from './ServicesSection';
import { SpecialDays } from './SpecialDays';
import { SubscriptionBanner } from './SubscriptionBanner';
import { TrustSection } from './TrustSection';

export const HomePage = () => (
  <div className="bands">
    <Hero />
    <QuickLinks />
    <FeaturedPoojas />
    <SpecialDays />
    <ServicesSection />
    <LiveSection />
    <AnnadhanamSection />
    <HowItWorks />
    <TrustSection />
    <QuoteBanner />
    <ProductsSection />
    <ReviewsSection />
    <SubscriptionBanner />
    <MobileBar />
  </div>
);
