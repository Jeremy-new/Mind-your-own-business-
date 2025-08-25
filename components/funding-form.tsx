"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DollarSign, Users, MapPin, Linkedin, Building2, TrendingUp } from "lucide-react"

const industries = [
  "B2B SaaS",
  "FinTech",
  "HealthTech",
  "EdTech",
  "E-commerce",
  "AI/ML",
  "Cybersecurity",
  "PropTech",
  "FoodTech",
  "CleanTech",
  "Gaming",
  "Other",
]

const startupStages = ["Pre-Seed", "Seed", "Series A", "Series B", "Series C+", "Growth Stage"]

const fundingRanges = [
  "$10K - $50K",
  "$50K - $100K",
  "$100K - $500K",
  "$500K - $1M",
  "$1M - $5M",
  "$5M - $10M",
  "$10M+",
]

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Netherlands",
  "Singapore",
  "Australia",
  "India",
  "Other",
]

export function FundingForm() {
  const [formData, setFormData] = useState({
    productDescription: "",
    businessModel: "",
    industry: "",
    startupStage: "",
    fundingNeeds: "",
    founderLinkedIn: "",
    country: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Integrate with funding finder API
    setIsSubmitted(true)

    // Simulate processing
    setTimeout(() => {
      setIsSubmitted(false)
    }, 3000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-br from-green-50 to-cyan-50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardContent className="pt-8">
                <div className="mb-4">
                  <DollarSign className="h-16 w-16 text-green-600 mx-auto mb-4" />
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-2">Funding Opportunities Incoming! 💰</h3>
                <p className="text-green-700 mb-4">
                  We're matching you with investors who actually fund companies like yours. No more spray-and-pray
                  pitching to VCs who don't get it.
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Results coming soon to your inbox
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-cyan-50">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-green-800">Find Funding That Actually Makes Sense</h2>
            <p className="text-lg text-green-700">
              Stop pitching to investors who don't understand your business. We'll find the ones who do (and have the
              checkbook to prove it).
            </p>
          </div>

          <Card className="border-2 border-green-200 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <DollarSign className="h-5 w-5" />
                Time to Get Funded Properly
              </CardTitle>
              <CardDescription className="text-green-600">
                The more specific you are, the better matches we can find. Generic gets you nowhere.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="productDescription" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Product/Service Description & Business Model *
                  </Label>
                  <Textarea
                    id="productDescription"
                    placeholder="What do you actually sell and how do you make money? Be specific about your revenue model, pricing, and how customers pay you."
                    value={formData.productDescription}
                    onChange={(e) => handleInputChange("productDescription", e.target.value)}
                    rows={4}
                    required
                    className="border-green-200 focus:border-green-400"
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="industry" className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Industry *
                    </Label>
                    <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                      <SelectTrigger className="border-green-200 focus:border-green-400">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startupStage" className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Startup Stage *
                    </Label>
                    <Select
                      value={formData.startupStage}
                      onValueChange={(value) => handleInputChange("startupStage", value)}
                    >
                      <SelectTrigger className="border-green-200 focus:border-green-400">
                        <SelectValue placeholder="Select your stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {startupStages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fundingNeeds" className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Funding Needs *
                    </Label>
                    <Select
                      value={formData.fundingNeeds}
                      onValueChange={(value) => handleInputChange("fundingNeeds", value)}
                    >
                      <SelectTrigger className="border-green-200 focus:border-green-400">
                        <SelectValue placeholder="How much do you need?" />
                      </SelectTrigger>
                      <SelectContent>
                        {fundingRanges.map((range) => (
                          <SelectItem key={range} value={range}>
                            {range}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country" className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Country *
                    </Label>
                    <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                      <SelectTrigger className="border-green-200 focus:border-green-400">
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="founderLinkedIn" className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4" />
                    Founder LinkedIn Profile
                  </Label>
                  <Input
                    id="founderLinkedIn"
                    placeholder="https://linkedin.com/in/your-profile"
                    value={formData.founderLinkedIn}
                    onChange={(e) => handleInputChange("founderLinkedIn", e.target.value)}
                    className="border-green-200 focus:border-green-400"
                  />
                  <div className="text-xs text-green-600">
                    Optional but recommended - helps investors see you're legit
                  </div>
                </div>

                <Alert className="border-green-200 bg-green-50">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-700">
                    <strong>Pro Tip:</strong> We match you with investors based on their actual portfolio, check size,
                    and investment thesis. No more pitching to people who can't write the check.
                  </AlertDescription>
                </Alert>

                <div className="flex flex-col gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white"
                  >
                    <DollarSign className="mr-2 h-5 w-5" />
                    Find My Funding Match
                  </Button>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓ Investor Database
                    </Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓ Portfolio Matching
                    </Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓ Check Size Filtering
                    </Badge>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓ Warm Introductions
                    </Badge>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
