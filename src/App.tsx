import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { IntroSection } from './components/IntroSection'
import { SelectedWorkSection } from './components/SelectedWorkSection'
import { JourneySection } from './components/JourneySection'
import { ToolkitSection } from './components/ToolkitSection'
import { ThroughTheLensSection } from './components/ThroughTheLensSection'
import { IdeasSection } from './components/IdeasSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export function App() {
  return (
    <div className="min-h-screen bg-[#0B1728] text-[#F5F7FA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#58B8F5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1728]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <IntroSection />
        <SelectedWorkSection />
        <JourneySection />
        <ToolkitSection />
        <ThroughTheLensSection />
        <IdeasSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
