"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Target, Users, DollarSign, Calendar, TrendingUp, Zap, MessageSquare, Globe } from "lucide-react"

interface BusinessIdea {
  ideaTitle: string
  sector: string
  target: string
}

export default function GTMStrategyPage() {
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
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold">Go-to-Market Strategy</h1>
                <p className="text-sm text-muted-foreground">Comprehensive GTM plan for {businessIdea.ideaTitle}</p>
              </div>
            </div>
          </div>
          <Badge variant="outline">{businessIdea.sector}</Badge>
        </div>
      </header>

      <main className="container py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="customer">Customer</TabsTrigger>
            <TabsTrigger value="channels">Channels</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  GTM Strategy Overview
                </CardTitle>
                <CardDescription>Your comprehensive go-to-market approach</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground">
                    Your go-to-market strategy focuses on direct customer acquisition through digital channels,
                    leveraging content marketing and strategic partnerships to build initial traction in the{" "}
                    {businessIdea.sector} market. The approach emphasizes rapid validation and iterative improvement
                    based on customer feedback.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Target Market
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {businessIdea.target || `${businessIdea.sector} companies looking for innovative solutions`}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Revenue Model
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {businessIdea.sector === "B2B Services" && "Subscription-based SaaS model"}
                        {businessIdea.sector === "EdTech/Non-Profit" && "Freemium with premium features"}
                        {businessIdea.sector === "Tech/AI" && "Usage-based pricing model"}
                        {businessIdea.sector === "Health/Pharma" && "Per-patient or per-provider licensing"}
                        {businessIdea.sector === "D2C/Lifestyle" && "Direct sales with subscription add-ons"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Success Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Customer acquisition cost, lifetime value, monthly recurring revenue, churn rate
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customer" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Customer Segmentation & Personas
                </CardTitle>
                <CardDescription>Detailed breakdown of your target customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <CardTitle className="text-lg">Primary Segment</CardTitle>
                      <Badge variant="secondary">70% of market</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-2">Demographics</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Company size: 50-500 employees</li>
                          <li>• Industry: {businessIdea.sector}</li>
                          <li>• Revenue: $5M-$50M annually</li>
                          <li>• Decision maker: VP/Director level</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Pain Points</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Manual processes consuming time</li>
                          <li>• Lack of real-time visibility</li>
                          <li>• Difficulty scaling operations</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardHeader>
                      <CardTitle className="text-lg">Secondary Segment</CardTitle>
                      <Badge variant="secondary">30% of market</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-2">Demographics</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Company size: 500+ employees</li>
                          <li>• Industry: Enterprise {businessIdea.sector}</li>
                          <li>• Revenue: $50M+ annually</li>
                          <li>• Decision maker: C-level executives</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Pain Points</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Complex integration requirements</li>
                          <li>• Compliance and security concerns</li>
                          <li>• Need for customization</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="channels" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  Customer Acquisition Channels
                </CardTitle>
                <CardDescription>Multi-channel approach to reach your target market</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Content Marketing
                        </CardTitle>
                        <Badge variant="secondary">Primary</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Blog posts, whitepapers, webinars, and thought leadership content targeting industry keywords
                      </p>
                      <div className="flex gap-2 text-xs">
                        <Badge variant="outline">SEO</Badge>
                        <Badge variant="outline">Webinars</Badge>
                        <Badge variant="outline">Case Studies</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Direct Sales
                        </CardTitle>
                        <Badge variant="secondary">Primary</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Inside sales team for inbound leads, outbound prospecting for enterprise accounts
                      </p>
                      <div className="flex gap-2 text-xs">
                        <Badge variant="outline">Inside Sales</Badge>
                        <Badge variant="outline">Account Management</Badge>
                        <Badge variant="outline">Demo Calls</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          Strategic Partnerships
                        </CardTitle>
                        <Badge variant="secondary">Secondary</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Integration partnerships with complementary software providers and consulting firms
                      </p>
                      <div className="flex gap-2 text-xs">
                        <Badge variant="outline">Technology Partners</Badge>
                        <Badge variant="outline">Channel Partners</Badge>
                        <Badge variant="outline">Referral Program</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Pricing Strategy
                </CardTitle>
                <CardDescription>Tiered pricing model optimized for different customer segments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <Card className="border-2 border-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">Starter</CardTitle>
                      <div className="text-3xl font-bold">
                        $99<span className="text-sm font-normal">/month</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <ul className="text-sm space-y-2">
                        <li>• Up to 5 users</li>
                        <li>• Basic features</li>
                        <li>• Email support</li>
                        <li>• Standard integrations</li>
                      </ul>
                      <Badge variant="secondary">Small teams</Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-primary">
                    <CardHeader>
                      <CardTitle className="text-lg">Professional</CardTitle>
                      <div className="text-3xl font-bold">
                        $299<span className="text-sm font-normal">/month</span>
                      </div>
                      <Badge className="w-fit">Most Popular</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <ul className="text-sm space-y-2">
                        <li>• Up to 25 users</li>
                        <li>• Advanced features</li>
                        <li>• Priority support</li>
                        <li>• Custom integrations</li>
                        <li>• Analytics dashboard</li>
                      </ul>
                      <Badge variant="secondary">Growing companies</Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">Enterprise</CardTitle>
                      <div className="text-3xl font-bold">Custom</div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <ul className="text-sm space-y-2">
                        <li>• Unlimited users</li>
                        <li>• All features</li>
                        <li>• Dedicated support</li>
                        <li>• Custom development</li>
                        <li>• SLA guarantees</li>
                      </ul>
                      <Badge variant="secondary">Large enterprises</Badge>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  GTM Timeline & Milestones
                </CardTitle>
                <CardDescription>12-month roadmap for market entry and growth</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  {[
                    {
                      phase: "Phase 1: Foundation",
                      timeline: "Months 1-3",
                      color: "blue",
                      milestones: [
                        "Complete product development",
                        "Hire initial sales team",
                        "Launch content marketing",
                        "Establish key partnerships",
                      ],
                    },
                    {
                      phase: "Phase 2: Launch",
                      timeline: "Months 4-6",
                      color: "green",
                      milestones: [
                        "Public product launch",
                        "Onboard first 50 customers",
                        "Implement customer feedback",
                        "Scale marketing efforts",
                      ],
                    },
                    {
                      phase: "Phase 3: Growth",
                      timeline: "Months 7-9",
                      color: "purple",
                      milestones: [
                        "Expand sales team",
                        "Launch enterprise tier",
                        "International expansion",
                        "Strategic acquisitions",
                      ],
                    },
                    {
                      phase: "Phase 4: Scale",
                      timeline: "Months 10-12",
                      color: "orange",
                      milestones: [
                        "1000+ customers",
                        "Series A funding",
                        "Product line expansion",
                        "Market leadership position",
                      ],
                    },
                  ].map((phase, index) => (
                    <Card key={index} className={`border-l-4 border-l-${phase.color}-500`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{phase.phase}</CardTitle>
                          <Badge variant="outline">{phase.timeline}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid gap-2 md:grid-cols-2">
                          {phase.milestones.map((milestone, i) => (
                            <li key={i} className="text-sm flex items-center gap-2">
                              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                              {milestone}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
