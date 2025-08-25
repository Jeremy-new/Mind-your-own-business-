import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            <Zap className="mr-2 h-4 w-4" />
            Stop Guessing, Start Knowing
          </Badge>

          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Your Business Idea{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Deserves Better
            </span>{" "}
            Than Hope
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Stop playing startup roulette. MYOB's 11 AI tools don't just validate your idea—they transform it into
            investor-ready gold. Because hoping isn't a business strategy, darling.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="text-base">
              Show Me The Money
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              Prove It First
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">11</div>
              <div className="text-sm text-muted-foreground">AI Experts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">∞</div>
              <div className="text-sm text-muted-foreground">Industries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground">Ideas Perfected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">0%</div>
              <div className="text-sm text-muted-foreground">BS Tolerance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
