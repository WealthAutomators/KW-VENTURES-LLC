import { HeroBanner } from "@/components/homepage/hero-banner";
import { BentoDiscovery } from "@/components/homepage/bento-discovery";
import { TrendingNow } from "@/components/homepage/trending-now";
import { EditorialFeature } from "@/components/homepage/editorial-feature";
import { LifestyleCollections } from "@/components/homepage/lifestyle-collections";
import { ProductCollection } from "@/components/homepage/product-collection";
import { LimitedFinds } from "@/components/homepage/limited-finds";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { ClosingCta } from "@/components/homepage/closing-cta";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BentoDiscovery />
      <TrendingNow />
      <EditorialFeature />
      <LifestyleCollections />
      <ProductCollection />
      <LimitedFinds />
      <CustomerReviews />
      <ClosingCta />
      <Newsletter />
    </>
  );
}
