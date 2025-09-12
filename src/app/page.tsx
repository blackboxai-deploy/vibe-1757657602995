import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { ProgramOverview } from '@/components/ProgramOverview'
import { NewsSection } from '@/components/NewsSection'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <HeroSection />
      <ProgramOverview />
      <NewsSection />
      <Footer />
    </main>
  )
}