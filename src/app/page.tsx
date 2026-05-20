import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { SocialProof } from "@/components/social-proof";
import { Features } from "@/components/features";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { DailyWisdom } from "@/components/daily-wisdom";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen">
        <Hero />
        <SocialProof />
        <DailyWisdom />
        <Features />
        <Pricing />
        <FAQ />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
