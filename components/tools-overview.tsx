import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Target,
  PresentationIcon as PresentationChart,
  Mic,
  FileText,
  Search,
  Briefcase,
  GraduationCap,
  Cpu,
  Heart,
  ShoppingBag,
  DollarSign,
} from "lucide-react"

const tools = [
  {
    name: "MYOB Inputs",
    description: "Collects & summarizes business ideas",
    icon: FileText,
    category: "Input Processing",
  },
  {
    name: "B2B Services Grader",
    description: "Specialized grading for B2B service businesses",
    icon: Briefcase,
    category: "Domain Grading",
  },
  {
    name: "EdTech & Non-Profit",
    description: "Education and social impact sector analysis",
    icon: GraduationCap,
    category: "Domain Grading",
  },
  {
    name: "Tech + AI",
    description: "Technology and AI startup evaluation",
    icon: Cpu,
    category: "Domain Grading",
  },
  {
    name: "Health & Pharmacy",
    description: "Healthcare and pharmaceutical sector grading",
    icon: Heart,
    category: "Domain Grading",
  },
  {
    name: "D2C Lifestyle",
    description: "Direct-to-consumer and lifestyle brand analysis",
    icon: ShoppingBag,
    category: "Domain Grading",
  },
  {
    name: "Master Summary",
    description: "Executive synthesis engine",
    icon: Brain,
    category: "Synthesis",
  },
  {
    name: "GTM Bot",
    description: "Go-to-market strategy generator",
    icon: Target,
    category: "Strategy",
  },
  {
    name: "Investor Finder",
    description: "Investor matching & outreach automation",
    icon: Search,
    category: "Funding",
  },
  {
    name: "Funding Finder",
    description: "Smart investor matching based on portfolio & check size",
    icon: DollarSign,
    category: "Funding",
  },
  {
    name: "PPT Maker",
    description: "Pitch deck architect",
    icon: PresentationChart,
    category: "Materials",
  },
  {
    name: "Elevator Pitch Audio",
    description: "Verbal pitch optimization",
    icon: Mic,
    category: "Materials",
  },
]

const categories = [
  { name: "Input Processing", color: "bg-blue-100 text-blue-800" },
  { name: "Domain Grading", color: "bg-purple-100 text-purple-800" },
  { name: "Synthesis", color: "bg-green-100 text-green-800" },
  { name: "Strategy", color: "bg-orange-100 text-orange-800" },
  { name: "Funding", color: "bg-red-100 text-red-800" },
  { name: "Materials", color: "bg-cyan-100 text-cyan-800" },
]

export function ToolsOverview() {
  return (
    <section id="tools" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">12 AI Experts Who Actually Know What They're Doing</h2>
          <p className="text-lg text-muted-foreground">
            Each tool is a specialist, not a generalist. Because your idea deserves expertise, not guesswork.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon
            const category = categories.find((c) => c.name === tool.category)

            return (
              <Card key={tool.name} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className={category?.color}>
                      {tool.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{tool.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
