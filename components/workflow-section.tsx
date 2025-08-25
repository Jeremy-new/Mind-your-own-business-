import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle } from "lucide-react"

const steps = [
  {
    step: 1,
    title: "Ingest & Normalize",
    description: "Parse raw input and structure according to our Canonical Schema",
    details: [
      "Handle any input format (JSON, form data, free text)",
      "Fill gaps with intelligent defaults",
      "Create structured business idea profile",
    ],
  },
  {
    step: 2,
    title: "Intelligent Routing",
    description: "Select the right domain expert based on your business sector",
    details: [
      "B2B Services, EdTech, Tech/AI, Health, or D2C",
      "400-500 word expert analysis",
      "Scoring across 6 key dimensions",
    ],
  },
  {
    step: 3,
    title: "Master Synthesis",
    description: "Create executive-ready summary with actionable insights",
    details: [
      "Investment-grade narrative overview",
      "Priority actions with timelines",
      "Domain-specific compliance flags",
    ],
  },
  {
    step: 4,
    title: "Value Expansion",
    description: "Generate comprehensive go-to-market assets in parallel",
    details: [
      "GTM strategy with validation experiments",
      "Investor matching and outreach templates",
      "Pitch deck outline and elevator pitch script",
    ],
  },
]

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How We Turn Dreams Into Data</h2>
          <p className="text-lg text-muted-foreground">
            No fluff, no filler. Just a systematic approach that actually works.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              <Card className="h-full border-t-4 border-t-primary/30">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge
                      variant="default"
                      className="w-8 h-8 rounded-full flex items-center justify-center p-0 bg-primary"
                    >
                      {step.step}
                    </Badge>
                    {index < steps.length - 1 && (
                      <ArrowRight className="hidden lg:block absolute -right-4 top-6 h-5 w-5 text-primary/60" />
                    )}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">{step.description}</CardDescription>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
