"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Cpu,
  Heart,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Target,
} from "lucide-react"

interface BusinessIdea {
  ideaTitle: string
  sector: string
}

export default function DomainGradingPage() {
  const router = useRouter()
  const [businessIdea, setBusinessIdea] = useState<BusinessIdea | null>(null)
  const [results, setResults] = useState<any>(null)

  useEffect(() => {
    const storedIdea = sessionStorage.getItem("myob_business_idea")
    const storedResults = sessionStorage.getItem("myob_analysis_results")

    if (storedIdea && storedResults) {
      setBusinessIdea(JSON.parse(storedIdea))
      setResults(JSON.parse(storedResults))
    } else {
      router.push("/")
    }
  }, [router])

  if (!businessIdea || !results) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const getSectorIcon = (sector: string) => {
    switch (sector) {
      case "B2B Services":
        return <Briefcase className="h-6 w-6" />
      case "EdTech/Non-Profit":
        return <GraduationCap className="h-6 w-6" />
      case "Tech/AI":
        return <Cpu className="h-6 w-6" />
      case "Health/Pharma":
        return <Heart className="h-6 w-6" />
      case "D2C/Lifestyle":
        return <ShoppingBag className="h-6 w-6" />
      default:
        return <Target className="h-6 w-6" />
    }
  }

  // Mock detailed scoring data
  const detailedScores = {
    marketOpportunity: { score: 85, details: "Large addressable market with clear growth trajectory" },
    competitiveAdvantage: { score: 72, details: "Moderate differentiation with room for improvement" },
    executionFeasibility: { score: 80, details: "Realistic execution plan with manageable complexity" },
    financialViability: { score: 75, details: "Solid revenue model with clear path to profitability" },
    teamCapability: { score: 70, details: "Strong technical skills, could benefit from domain expertise" },
    scalabilityPotential: { score: 82, details: "High scalability with network effects potential" },
  }

  const overallScore = Math.round(
    Object.values(detailedScores).reduce((sum, item) => sum + item.score, 0) / Object.keys(detailedScores).length,
  )

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/results")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Results
            </Button>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                {getSectorIcon(businessIdea.sector)}
              </div>
              <div>
                <h1 className="font-semibold">{businessIdea.sector} Domain Analysis</h1>
                <p className="text-sm text-muted-foreground">Expert grading for {businessIdea.ideaTitle}</p>
              </div>
            </div>
          </div>
          <Badge variant="outline" className="text-lg px-3 py-1">
            {overallScore}/100
          </Badge>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* Overall Assessment */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Overall Assessment
            </CardTitle>
            <CardDescription>Comprehensive analysis from our {businessIdea.sector} domain expert</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-primary">{overallScore}</div>
              <div className="flex-1">
                <Progress value={overallScore} className="h-3" />
                <p className="text-sm text-muted-foreground mt-1">
                  {overallScore >= 80
                    ? "Strong potential"
                    : overallScore >= 60
                      ? "Moderate potential"
                      : "Needs improvement"}
                </p>
              </div>
            </div>

            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground">
                Based on our specialized {businessIdea.sector} analysis, this business idea demonstrates solid
                fundamentals with particular strength in market opportunity and scalability. The solution addresses a
                genuine market need with a clear value proposition, though competitive positioning could be strengthened
                through deeper differentiation.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Scoring Breakdown */}
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(detailedScores).map(([key, data]) => (
            <Card key={key} className="relative">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</CardTitle>
                  <div className="flex items-center gap-2">
                    {data.score >= 80 ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : data.score >= 60 ? (
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="text-2xl font-bold">{data.score}</span>
                  </div>
                </div>
                <Progress value={data.score} className="h-2" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{data.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sector-Specific Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getSectorIcon(businessIdea.sector)}
              {businessIdea.sector} Specific Insights
            </CardTitle>
            <CardDescription>Industry-specific analysis and recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <h4 className="font-semibold text-green-600">Industry Strengths</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {businessIdea.sector === "B2B Services" && "Strong recurring revenue potential"}
                    {businessIdea.sector === "EdTech/Non-Profit" && "Growing market with social impact"}
                    {businessIdea.sector === "Tech/AI" && "High scalability and automation potential"}
                    {businessIdea.sector === "Health/Pharma" && "Essential service with regulatory moats"}
                    {businessIdea.sector === "D2C/Lifestyle" && "Direct customer relationships and brand building"}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Clear value proposition for target market
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Established customer acquisition channels
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-orange-600">Industry Challenges</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    {businessIdea.sector === "B2B Services" && "Long sales cycles and complex decision making"}
                    {businessIdea.sector === "EdTech/Non-Profit" && "Budget constraints and slow adoption"}
                    {businessIdea.sector === "Tech/AI" && "Intense competition and rapid technology changes"}
                    {businessIdea.sector === "Health/Pharma" && "Strict regulatory requirements and compliance"}
                    {businessIdea.sector === "D2C/Lifestyle" && "High customer acquisition costs and retention"}
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    Need for specialized domain expertise
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    Capital requirements for market entry
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Strategic Recommendations</CardTitle>
            <CardDescription>Actionable next steps to strengthen your position</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-600">Immediate Actions (0-3 months)</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Conduct customer discovery interviews</li>
                    <li>• Validate core value proposition</li>
                    <li>• Build minimum viable product</li>
                    <li>• Establish key partnerships</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-600">Short-term Goals (3-12 months)</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Launch beta with early customers</li>
                    <li>• Refine product-market fit</li>
                    <li>• Develop go-to-market strategy</li>
                    <li>• Secure initial funding round</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-purple-600">Long-term Vision (1-3 years)</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Scale customer acquisition</li>
                    <li>• Expand product offerings</li>
                    <li>• Enter adjacent markets</li>
                    <li>• Build sustainable competitive moats</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
