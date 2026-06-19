import { AboutSection } from "@/components/about-section"
import { HeroSection } from "@/components/hero-section"
import { MenuExplorer } from "@/components/menu-explorer"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <MenuExplorer />
      <AboutSection />
      <SiteFooter />
    </main>
  )
}
