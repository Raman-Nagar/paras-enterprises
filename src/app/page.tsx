import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { FeaturedMaterials } from "@/components/sections/FeaturedMaterials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProductCategories />
      <SolutionsSection />
      <FeaturedMaterials />
      <WhyChooseUs />
      <ApplicationsSection />
      <HowItWorksSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
