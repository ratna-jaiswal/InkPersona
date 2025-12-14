import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { AppPreviewSection } from "@/components/app-preview-section"
import { StoryShowcase } from "@/components/story-showcase"
import { CharacterSection } from "@/components/character-section"
import { ComparisonSection } from "@/components/comparison-section"
import { CommunitySection } from "@/components/community-section"
import { WaitlistSection } from "@/components/waitlist-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <AppPreviewSection />
      <StoryShowcase />
      <CharacterSection />
      <ComparisonSection />
      <CommunitySection />
      <WaitlistSection />
      <Footer />
    </main>
  )
}
