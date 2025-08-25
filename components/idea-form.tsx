"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Loader2, Sparkles, AlertCircle, CheckCircle, Clock, RefreshCw } from "lucide-react"
import { RelevanceAPI, type BusinessIdea } from "@/lib/relevance-api"

const sectors = ["B2B Services", "EdTech/Non-Profit", "Tech/AI", "Health/Pharma", "D2C/Lifestyle"]
const stages = ["Idea", "Prototype", "MVP", "Pre-Revenue", "Revenue"]

const processingSteps = [
  { id: "inputs", name: "Processing Inputs", description: "Analyzing your business idea" },
  { id: "routing", name: "Expert Routing", description: "Selecting domain specialist" },
  { id: "grading", name: "Domain Analysis", description: "Deep sector evaluation" },
  { id: "synthesis", name: "Master Summary", description: "Creating executive overview" },
  { id: "parallel", name: "Generating Assets", description: "GTM, investors, pitch materials" },
  { id: "complete", name: "Analysis Complete", description: "Preparing your results" },
]

export function IdeaForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [retryCount, setRetryCount] = useState(0)
  const [formData, setFormData] = useState({
    ideaTitle: "",
    oneLiner: "",
    sector: "",
    stage: "",
    problem: "",
    solution: "",
    target: "",
    apiKey: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setCurrentStep(0)
    setRetryCount(0)

    try {
      const api = new RelevanceAPI(formData.apiKey)

      const businessIdea: BusinessIdea = {
        ideaTitle: formData.ideaTitle,
        oneLiner: formData.oneLiner,
        sector: formData.sector,
        stage: formData.stage,
        problem: formData.problem,
        solution: formData.solution,
        target: formData.target,
      }

      // Simulate step progression for better UX
      const stepInterval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < processingSteps.length - 1) {
            return prev + 1
          }
          return prev
        })
      }, 2000)

      const result = await api.analyzeBusinessIdea(businessIdea)

      clearInterval(stepInterval)
      setCurrentStep(processingSteps.length - 1)

      if (result.success && result.data) {
        // Store results in sessionStorage for the results page
        sessionStorage.setItem("myob_analysis_results", JSON.stringify(result.data))
        sessionStorage.setItem("myob_business_idea", JSON.stringify(businessIdea))

        // Navigate to results page
        setTimeout(() => {
          router.push("/results")
        }, 1000)
      } else {
        clearInterval(stepInterval)
        setError(result.error || "Analysis failed. Please check your API key and try again.")
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      setError("Something went wrong. Please check your API key and try again.")
    } finally {
      setIsLoading(false)
      setCurrentStep(0)
    }
  }

  const handleRetry = () => {
    if (retryCount < 3) {
      setRetryCount((prev) => prev + 1)
      setError(null)
      handleSubmit({ preventDefault: () => {} } as React.FormEvent)
    } else {
      setError("Maximum retry attempts reached. Please check your API key and try again later.")
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="start" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Stop Guessing?</h2>
            <p className="text-lg text-muted-foreground">
              Submit your idea and let our AI experts do what they do best—tell you the truth.
            </p>
          </div>

          <Card className="border-2 border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Time to Get Real About Your Idea
              </CardTitle>
              <CardDescription>The more details you give us, the more brutally honest we can be</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="flex items-center justify-between">
                    <span>{error}</span>
                    {retryCount < 3 && (
                      <Button variant="outline" size="sm" onClick={handleRetry} className="ml-4 bg-transparent">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Retry ({3 - retryCount} left)
                      </Button>
                    )}
                  </AlertDescription>
                </Alert>
              )}

              {isLoading && (
                <Card className="mb-6 border-primary/20 bg-primary/5">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      Analyzing Your Idea
                    </CardTitle>
                    <Progress value={(currentStep / (processingSteps.length - 1)) * 100} className="h-2" />
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div key={step.id} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full border-2">
                          {index < currentStep ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : index === currentStep ? (
                            <Loader2 className="h-3 w-3 animate-spin text-primary" />
                          ) : (
                            <Clock className="h-3 w-3 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div
                            className={`text-sm font-medium ${
                              index <= currentStep ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {step.name}
                          </div>
                          <div className="text-xs text-muted-foreground">{step.description}</div>
                        </div>
                        {index === currentStep && (
                          <Badge variant="secondary" className="text-xs">
                            Processing...
                          </Badge>
                        )}
                        {index < currentStep && (
                          <Badge variant="default" className="text-xs bg-green-500">
                            Complete
                          </Badge>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="ideaTitle">Idea Title *</Label>
                    <Input
                      id="ideaTitle"
                      placeholder="e.g., AI-Powered Customer Support Platform"
                      value={formData.ideaTitle}
                      onChange={(e) => handleInputChange("ideaTitle", e.target.value)}
                      disabled={isLoading}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="oneLiner">One-Liner *</Label>
                    <Input
                      id="oneLiner"
                      placeholder="Sell us on it in one sentence"
                      value={formData.oneLiner}
                      onChange={(e) => handleInputChange("oneLiner", e.target.value)}
                      maxLength={140}
                      disabled={isLoading}
                      required
                    />
                    <div className="text-xs text-muted-foreground">{formData.oneLiner.length}/140 characters</div>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="sector">Business Sector *</Label>
                    <Select
                      value={formData.sector}
                      onValueChange={(value) => handleInputChange("sector", value)}
                      disabled={isLoading}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your sector" />
                      </SelectTrigger>
                      <SelectContent>
                        {sectors.map((sector) => (
                          <SelectItem key={sector} value={sector}>
                            {sector}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stage">Current Stage *</Label>
                    <Select
                      value={formData.stage}
                      onValueChange={(value) => handleInputChange("stage", value)}
                      disabled={isLoading}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your stage" />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="problem">Problem Statement *</Label>
                  <Textarea
                    id="problem"
                    placeholder="What problem are you solving? And don't say 'people need this'—be specific."
                    value={formData.problem}
                    onChange={(e) => handleInputChange("problem", e.target.value)}
                    rows={3}
                    disabled={isLoading}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="solution">Solution Description *</Label>
                  <Textarea
                    id="solution"
                    placeholder="How does your solution actually work? What makes it different from the 47 other 'solutions'?"
                    value={formData.solution}
                    onChange={(e) => handleInputChange("solution", e.target.value)}
                    rows={3}
                    disabled={isLoading}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target">Target Customer</Label>
                  <Textarea
                    id="target"
                    placeholder="Who exactly will pay for this? 'Everyone' is not an answer."
                    value={formData.target}
                    onChange={(e) => handleInputChange("target", e.target.value)}
                    rows={2}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apiKey">Relevance API Key *</Label>
                  <Input
                    id="apiKey"
                    type="password"
                    placeholder="bc855e51-5c1b-4b25-8a51-5dda61b2c2eb:sk-..."
                    value={formData.apiKey}
                    onChange={(e) => handleInputChange("apiKey", e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  <div className="text-xs text-muted-foreground">
                    Format: project_id:api_key (we don't store this, promise)
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isLoading}
                    className="w-full md:w-auto bg-primary hover:bg-primary/90"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {processingSteps[currentStep]?.name || "Getting Real About Your Idea..."}
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Hit Me With The Truth
                      </>
                    )}
                  </Button>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">✓ Brutal Honesty</Badge>
                    <Badge variant="secondary">✓ Market Reality Check</Badge>
                    <Badge variant="secondary">✓ GTM That Works</Badge>
                    <Badge variant="secondary">✓ Real Investors</Badge>
                    <Badge variant="secondary">✓ Pitch That Sells</Badge>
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
