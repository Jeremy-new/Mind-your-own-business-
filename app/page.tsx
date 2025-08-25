import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ToolsOverview } from "@/components/tools-overview"
import { WorkflowSection } from "@/components/workflow-section"
import { IdeaForm } from "@/components/idea-form"
import { Footer } from "@/components/footer"
import { FundingForm } from "@/components/funding-form"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ToolsOverview />
        <WorkflowSection />
        <IdeaForm />
        <FundingForm />
      </main>
      <Footer />
    </div>
  )
}
