import { Nav, Hero } from "@/components/landing/top";
import { ScrollReveal } from "@/components/landing/reveal";
import {
  Features,
  FinalCta,
  Footer,
  GetStarted,
  HowItWorks,
  Providers,
  Savings,
  Pricing,
  Services,
  Testimonials,
  Tools,
} from "@/components/landing/sections";

export default function Home() {
  return (
    <main id="main-content" className="relative min-h-screen">
      {/* Decorative background: accent grid + vignette */}
      <div className="landing-bg" aria-hidden="true">
        <div className="landing-grid" />
        <div className="landing-vignette" />
      </div>

      <div className="relative z-10">
        <ScrollReveal />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:h-10 focus:items-center focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:text-sm focus:font-semibold focus:text-white focus:shadow-glow"
        >
          Skip to content
        </a>
        <Nav />
        <Hero />
        <Services />
        <HowItWorks />
        <Providers />
        <Tools />
        <Features />
        <Savings />
        <Pricing />
        <GetStarted />
        <Testimonials />
        <FinalCta />
        <Footer />
      </div>
    </main>
  );
}
