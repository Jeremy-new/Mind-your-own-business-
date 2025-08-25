"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Search, Building, MapPin, DollarSign, TrendingUp, Mail, ExternalLink } from "lucide-react"

interface BusinessIdea {
  ideaTitle: string
  sector: string
  stage: string
}

export default function InvestorMatchingPage() {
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

  const investors = [
    {
      name: "Andreessen Horowitz",
      type: "Tier 1 VC",
      focus: businessIdea.sector,
      stage: "Series A-B",
      checkSize: "$5M-$50M",
      location: "Menlo Park, CA",
      match: 92,
      portfolio: ["Airbnb", "Facebook", "Stripe"],
      contact: "a16z.com",
      description: "Leading venture capital firm with deep expertise in technology and strong network effects.",
    },
    {
      name: "Sequoia Capital",
      type: "Tier 1 VC",
      focus: "Enterprise Software",
      stage: "Seed-Series A",
      checkSize: "$1M-$25M",
      location: "Menlo Park, CA",
      match: 88,
      portfolio: ["Google", "Apple", "WhatsApp"],
      contact: "sequoiacap.com",
      description: "Legendary VC firm known for backing category-defining companies and providing hands-on support.",
    },
    {
      name: "First Round Capital",
      type: "Early Stage VC",
      focus: "B2B SaaS",
      stage: "Pre-Seed-Seed",
      checkSize: "$500K-$10M",
      location: "Philadelphia, PA",
      match: 85,
      portfolio: ["Uber", "Square", "Notion"],
      contact: "firstround.com",
      description: "Early-stage focused firm with exceptional founder support and platform resources.",
    },
    {
      name: "Bessemer Venture Partners",
      type: "Growth VC",
      focus: businessIdea.sector,
      stage: "Series B-C",
      checkSize: "$10M-$100M",
      location: "San Francisco, CA",
      match: 82,
      portfolio: ["LinkedIn", "Shopify", "Twilio"],
      contact: "bvp.com",
      description: "Growth-stage investor with century-long track record and global presence.",
    },
    {
      name: "Accel Partners",
      type: "Multi-Stage VC",
      focus: "Technology",
      stage: "Seed-Series B",
      checkSize: "$1M-$50M",
      location: "Palo Alto, CA",
      match: 79,
      portfolio: ["Facebook", "Slack", "Dropbox"],
      contact: "accel.com",
      description: "Global venture capital firm partnering with exceptional entrepreneurs.",
    },
    {
      name: "Index Ventures",
      type: "International VC",
      focus: "Software",
      stage: "Seed-Series A",
      checkSize: "$2M-$20M",
      location: "London, UK",
      match: 76,
      portfolio: ["Skype", "Dropbox", "Figma"],
      contact: "indexventures.com",
      description: "European-based firm with strong presence in US market and enterprise focus.",
    },
  ]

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
                <Search className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold">Investor Matching</h1>
                <p className="text-sm text-muted-foreground">Curated investors for {businessIdea.ideaTitle}</p>
              </div>
            </div>
          </div>
          <Badge variant="outline">{investors.length} Matches Found</Badge>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* Matching Overview */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Investor Matching Overview
            </CardTitle>
            <CardDescription>AI-powered investor recommendations based on your business profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{investors.length}</div>
                <div className="text-sm text-muted-foreground">Total Matches</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{investors.filter((i) => i.match >= 80).length}</div>
                <div className="text-sm text-muted-foreground">High Match</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round(investors.reduce((sum, i) => sum + i.match, 0) / investors.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Match</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {investors.filter((i) => i.stage.includes(businessIdea.stage)).length}
                </div>
                <div className="text-sm text-muted-foreground">Stage Match</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Investor Cards */}
        <div className="space-y-6">
          {investors.map((investor, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl">{investor.name}</CardTitle>
                      <Badge
                        variant={investor.match >= 85 ? "default" : investor.match >= 75 ? "secondary" : "outline"}
                      >
                        {investor.match}% Match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        {investor.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {investor.location}
                      </div>
                    </div>
                  </div>
                  <Progress value={investor.match} className="w-24 h-2" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{investor.description}</p>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Investment Focus</div>
                    <Badge variant="outline">{investor.focus}</Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Stage</div>
                    <Badge variant="outline">{investor.stage}</Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      Check Size
                    </div>
                    <div className="text-sm text-muted-foreground">{investor.checkSize}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Notable Portfolio</div>
                    <div className="text-sm text-muted-foreground">{investor.portfolio.slice(0, 2).join(", ")}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-2" />
                      Get Introduction
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Visit Website
                    </Button>
                  </div>
                  <div className="text-sm text-muted-foreground">Contact: {investor.contact}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Outreach Templates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Email Templates
            </CardTitle>
            <CardDescription>Proven outreach templates for investor communications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Cold Outreach</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 p-3 rounded text-sm">
                    <p className="mb-2">
                      Subject: {businessIdea.ideaTitle} - {businessIdea.sector} opportunity
                    </p>
                    <p className="text-muted-foreground">
                      Hi [Name], I'm reaching out because [Firm] has invested in companies like [Portfolio Company] in
                      the {businessIdea.sector} space. We're building {businessIdea.ideaTitle} and would love to share
                      our traction and vision...
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Warm Introduction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 p-3 rounded text-sm">
                    <p className="mb-2">Subject: Introduction to [Investor Name]</p>
                    <p className="text-muted-foreground">
                      [Mutual Contact], thank you for offering to introduce me to [Investor]. We're building{" "}
                      {businessIdea.ideaTitle} and have achieved [key metric]. I'd love to share our progress and
                      discuss potential partnership...
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
