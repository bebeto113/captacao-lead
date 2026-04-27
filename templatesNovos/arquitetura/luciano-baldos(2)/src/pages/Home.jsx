import TopNavBar from '../components/TopNavBar.jsx'
import HeroSection from '../components/HeroSection.jsx'
import AboutSection from '../components/AboutSection.jsx'
import PortfolioSection from '../components/PortfolioSection.jsx'
import ServicesSection from '../components/ServicesSection.jsx'
import BlueprintSection from '../components/BlueprintSection.jsx'
import CTASection from '../components/CTASection.jsx'
import FooterSection from '../components/FooterSection.jsx'

export default function Home() {
  return (
    <div className="min-h-screen bg-surface">
      <TopNavBar />
      <main>
        <HeroSection />
        <PortfolioSection id="portfolio" />
        <AboutSection id="sobre" />
        <ServicesSection id="servicos" />
        <BlueprintSection id="metodo" />
        <CTASection id="contato" />
      </main>
      <FooterSection />
    </div>
  )
}
