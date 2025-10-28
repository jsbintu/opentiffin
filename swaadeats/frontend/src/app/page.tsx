import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Plans } from '@/components/sections/Plans';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { FeaturedMenu } from '@/components/sections/FeaturedMenu';
import { Testimonials } from '@/components/sections/Testimonials';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions, QuickOrderButton } from '@/components/ui/FloatingActions';
import { ScrollProgress, ScrollToTop } from '@/components/ui/ScrollProgress';
import { PromoBanner } from '@/components/ui/NotificationBanner';

export default function Home() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <PromoBanner />
      <Header />
      <main>
        <Hero />
        <Features />
        <Plans />
        <HowItWorks />
        <FeaturedMenu />
        <Testimonials />
      </main>
      <Footer />
      <FloatingActions />
      <QuickOrderButton />
      <ScrollToTop />
    </div>
  );
}
