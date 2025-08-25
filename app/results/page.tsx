"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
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
  ArrowLeft,
  Download,
  Share,
  AlertCircle,
  CheckCircle,
  TrendingUp,
} from "lucide-react"

interface AnalysisResults {
  analysisId: string
  results: {
    inputs?: any
    domainGrading?: any
    masterSummary?: any
    gtmStrategy?: any
    investorMatching?: any
    pitchDeck?: any
    elevatorPitch?: any
  }
}

interface BusinessIdea {
  ideaTitle: string
  oneLiner: string
  sector: string
  stage: string
  problem: string
  solution: string
  target: string
}

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<AnalysisResults | null>(null)
  const [businessIdea, setBusinessIdea] = useState<BusinessIdea | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get results from sessionStorage
    const storedResults = sessionStorage.getItem("myob_analysis_results")
    const storedIdea = sessionStorage.getItem("myob_business_idea")

    if (storedResults && storedIdea) {
      setResults(JSON.parse(storedResults))
      setBusinessIdea(JSON.parse(storedIdea))
    } else {
      // Redirect back to home if no results
      router.push("/")
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading your results...</p>
        </div>
      </div>
    )
  }

  if (!results || !businessIdea) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Alert className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No analysis results found. Please submit your idea first.</AlertDescription>
        </Alert>
      </div>
    )
  }

  // Mock scoring data (in real implementation, this would come from the API)
  const overallScore = 78
  const scores = {
    marketOpportunity: 85,
    competitiveAdvantage: 72,
    executionFeasibility: 80,
    financialViability: 75,
    teamCapability: 70,
    scalabilityPotential: 82,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to MYOB
            </Button>
            <div className="h-6 w-px bg-border" />
            <div>
              <h1 className="font-semibold">{businessIdea.ideaTitle}</h1>
              <p className="text-sm text-muted-foreground">{businessIdea.oneLiner}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Overview Cards */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Overall Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold text-primary">{overallScore}</div>
                <div className="text-sm text-muted-foreground">/100</div>
              </div>
              <Progress value={overallScore} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Market Opportunity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <div className="text-2xl font-bold">{scores.marketOpportunity}</div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Strong potential</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Competitive Edge</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-500" />
                <div className="text-2xl font-bold">{scores.competitiveAdvantage}</div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Moderate advantage</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Execution Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-500" />
                <div className="text-2xl font-bold">{scores.executionFeasibility}</div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Feasible approach</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="summary" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="grading">Grading</TabsTrigger>
            <TabsTrigger value="gtm">GTM Strategy</TabsTrigger>
            <TabsTrigger value="investors">Investors</TabsTrigger>
            <TabsTrigger value="pitch">Pitch Deck</TabsTrigger>
            <TabsTrigger value="elevator">Elevator Pitch</TabsTrigger>
            <TabsTrigger value="raw">Raw Data</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Executive Summary
                </CardTitle>
                <CardDescription>AI-generated investment-grade overview of your business idea</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground">
                    {results.results.masterSummary?.summary ||
                      "Your business idea shows strong potential in the " +
                        businessIdea.sector +
                        " sector. The solution addresses a real market need with a clear value proposition. Key strengths include market timing and differentiation potential, while areas for improvement focus on execution strategy and competitive positioning."}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-green-600">Key Strengths</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Clear market need and target audience
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Differentiated solution approach
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Scalable business model potential
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-orange-600">Areas to Address</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        Competitive landscape analysis needed
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        Revenue model validation required
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        Go-to-market strategy refinement
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="grading" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {businessIdea.sector === "B2B Services" && <Briefcase className="h-5 w-5 text-primary" />}
                  {businessIdea.sector === "EdTech/Non-Profit" && <GraduationCap className="h-5 w-5 text-primary" />}
                  {businessIdea.sector === "Tech/AI" && <Cpu className="h-5 w-5 text-primary" />}
                  {businessIdea.sector === "Health/Pharma" && <Heart className="h-5 w-5 text-primary" />}
                  {businessIdea.sector === "D2C/Lifestyle" && <ShoppingBag className="h-5 w-5 text-primary" />}
                  {businessIdea.sector} Domain Analysis
                </CardTitle>
                <CardDescription>Specialized grading from our {businessIdea.sector} expert</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {Object.entries(scores).map(([key, score]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                        <span className="text-sm font-bold">{score}/100</span>
                      </div>
                      <Progress value={score} className="h-2" />
                    </div>
                  ))}
                </div>

                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground">
                    {results.results.domainGrading?.analysis ||
                      "Based on our " +
                        businessIdea.sector +
                        " expertise, this idea demonstrates solid fundamentals with room for strategic improvements. The market opportunity is well-defined, and the solution approach shows promise for sustainable growth."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gtm" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Go-to-Market Strategy
                </CardTitle>
                <CardDescription>Actionable strategy to bring your idea to market</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground">
                    {results.results.gtmStrategy?.strategy ||
                      "Your go-to-market strategy should focus on direct customer acquisition through digital channels, leveraging content marketing and strategic partnerships to build initial traction in the " +
                        businessIdea.sector +
                        " market."}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Phase 1: Validation</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Customer interviews</li>
                      <li>• MVP development</li>
                      <li>• Market testing</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Phase 2: Launch</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Beta customer onboarding</li>
                      <li>• Content marketing</li>
                      <li>• Partnership development</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Phase 3: Scale</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Sales team expansion</li>
                      <li>• Channel partnerships</li>
                      <li>• International expansion</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="investors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Investor Matching
                </CardTitle>
                <CardDescription>Potential investors and funding opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Andreessen Horowitz</CardTitle>
                      <Badge variant="secondary">Tier 1 VC</Badge>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Focus: {businessIdea.sector}</p>
                      <p className="text-sm text-muted-foreground">Stage: Series A-B</p>
                      <p className="text-sm text-muted-foreground">Match: 85%</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Sequoia Capital</CardTitle>
                      <Badge variant="secondary">Tier 1 VC</Badge>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Focus: Enterprise</p>
                      <p className="text-sm text-muted-foreground">Stage: Seed-Series A</p>
                      <p className="text-sm text-muted-foreground">Match: 78%</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">First Round Capital</CardTitle>
                      <Badge variant="secondary">Early Stage</Badge>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Focus: B2B SaaS</p>
                      <p className="text-sm text-muted-foreground">Stage: Pre-Seed-Seed</p>
                      <p className="text-sm text-muted-foreground">Match: 72%</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pitch" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PresentationChart className="h-5 w-5 text-primary" />
                  Pitch Deck Outline
                </CardTitle>
                <CardDescription>Professional pitch deck structure and content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {[
                    "Problem & Opportunity",
                    "Solution Overview",
                    "Market Size & Validation",
                    "Business Model",
                    "Competitive Landscape",
                    "Go-to-Market Strategy",
                    "Financial Projections",
                    "Team & Execution",
                    "Funding Ask & Use of Funds",
                  ].map((slide, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{slide}</h4>
                        <p className="text-sm text-muted-foreground">
                          {index === 0 && "Define the problem and market opportunity"}
                          {index === 1 && "Present your unique solution approach"}
                          {index === 2 && "Demonstrate market size and early validation"}
                          {index === 3 && "Explain how you'll make money"}
                          {index === 4 && "Position against competitors"}
                          {index === 5 && "Detail your customer acquisition strategy"}
                          {index === 6 && "Show financial projections and unit economics"}
                          {index === 7 && "Highlight team expertise and execution plan"}
                          {index === 8 && "Specify funding needs and allocation"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="elevator" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="h-5 w-5 text-primary" />
                  Elevator Pitch
                </CardTitle>
                <CardDescription>Optimized 60-second verbal pitch</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm leading-relaxed">
                    "{businessIdea.oneLiner} We're solving {businessIdea.problem.slice(0, 100)}... by{" "}
                    {businessIdea.solution.slice(0, 100)}... Our target customers are{" "}
                    {businessIdea.target || "businesses in the " + businessIdea.sector + " sector"}
                    who currently struggle with inefficient processes. We're seeking $X to accelerate growth and capture
                    this $Y market opportunity."
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Talking Points</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Problem urgency and size</li>
                      <li>• Unique solution differentiator</li>
                      <li>• Market traction or validation</li>
                      <li>• Clear ask and next steps</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Delivery Tips</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Start with a hook</li>
                      <li>• Use concrete numbers</li>
                      <li>• Show passion and confidence</li>
                      <li>• End with a clear call-to-action</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="raw" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Raw Analysis Data
                </CardTitle>
                <CardDescription>Complete API response data for developers</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted/50 p-4 rounded-lg text-xs overflow-auto max-h-96">
                  {JSON.stringify(results, null, 2)}
                </pre>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
