import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SalarySection } from "@/components/salary-section"
import { CompanyCredentials } from "@/components/company-credentials"
import { ProblemSolution } from "@/components/problem-solution"
import { DramaticCTA } from "@/components/dramatic-cta"
import { EncouragementSection } from "@/components/encouragement-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemSolution />
        <SalarySection />
        <DramaticCTA />
        <CompanyCredentials />
        <EncouragementSection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
