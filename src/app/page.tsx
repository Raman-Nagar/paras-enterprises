import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FeaturedMaterials } from "@/components/sections/FeaturedMaterials";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { TrustGuidanceSection } from "@/components/sections/TrustGuidanceSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProductCategories />
      <SolutionsSection />
      <WhyChooseUs />
      <FeaturedMaterials />
      <ApplicationsSection />
      <BrandsSection />
      <TrustGuidanceSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
