import { Navbar }          from "@/components/sections/Navbar";
import { Hero }            from "@/components/sections/Hero";
import { LogosStrip }      from "@/components/sections/LogosStrip";
import { HowItWorks }      from "@/components/sections/HowItWorks";
import { FeaturesGrid }    from "@/components/sections/FeaturesGrid";
import { ContextShowcase } from "@/components/sections/ContextShowcase";
import { Testimonials }    from "@/components/sections/Testimonials";
import { Pricing }         from "@/components/sections/Pricing";
import { FAQ }             from "@/components/sections/FAQ";
import { FinalCTA }        from "@/components/sections/FinalCTA";
import { Footer }          from "@/components/sections/Footer";

/**
 * UpTop AI — Landing page assembly.
 * Server component: each section manages its own client-side hydration.
 */
export function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogosStrip />
      <HowItWorks />
      <FeaturesGrid />
      <ContextShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
