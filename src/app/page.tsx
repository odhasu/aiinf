import { FaqSection } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/FaqSection";
import { FinalCta } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/FinalCta";
import { MediaCarousel } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/MediaCarousel";
import { ProductHero } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/ProductHero";
import { PurchaseHeader } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/PurchaseHeader";
import { SiteFooter } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/SiteFooter";
import { SocialProof } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/SocialProof";
import { TutorialGrowth } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/TutorialGrowth";
import { UseCases } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/UseCases";
import { WorkflowShowcase } from "@/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/WorkflowShowcase";

export default function Home() {
  return (
    <div className="ten-sor-labs-page">
      <PurchaseHeader />
      <main>
        <ProductHero />
        <MediaCarousel />
        <WorkflowShowcase />
        <TutorialGrowth />
        <UseCases />
        <SocialProof />
        <FinalCta />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
