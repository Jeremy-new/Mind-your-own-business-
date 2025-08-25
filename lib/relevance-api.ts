// Types for Relevance API
export interface BusinessIdea {
  ideaTitle: string
  oneLiner: string
  sector: string
  stage: string
  problem: string
  solution: string
  target: string
}

export interface RelevanceResponse {
  success: boolean
  data?: {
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
  error?: string
}

const RELEVANCE_BASE_URL = "https://api-f1db6c.stack.tryrelevance.com"

export class RelevanceAPI {
  private apiKey: string
  private projectId: string

  constructor(apiKey: string) {
    // Parse the API key format: project_id:api_key
    const [projectId, actualApiKey] = apiKey.split(":")
    this.projectId = projectId
    this.apiKey = actualApiKey
  }

  private async makeRequest(endpoint: string, data: any): Promise<any> {
    const maxRetries = 3
    let lastError: Error | null = null

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`[v0] API request attempt ${attempt}/${maxRetries} to ${endpoint}`)

        const url = `${RELEVANCE_BASE_URL}/latest${endpoint}`
        console.log(`[v0] Full URL: ${url}`)

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${this.apiKey}`,
          },
          body: JSON.stringify(data),
        })

        if (!response.ok) {
          const errorText = await response.text()
          console.log(`[v0] Response status: ${response.status}`)
          console.log(`[v0] Response text: ${errorText}`)
          throw new Error(`API request failed (${response.status}): ${errorText}`)
        }

        const result = await response.json()
        console.log(`[v0] API response received:`, result)
        return result
      } catch (error) {
        lastError = error as Error
        console.error(`[v0] API request attempt ${attempt} failed:`, error)

        if (attempt < maxRetries) {
          // Exponential backoff: wait 1s, 2s, 4s
          const delay = Math.pow(2, attempt - 1) * 1000
          console.log(`[v0] Retrying in ${delay}ms...`)
          await new Promise((resolve) => setTimeout(resolve, delay))
        }
      }
    }

    throw lastError || new Error("All retry attempts failed")
  }

  async analyzeBusinessIdea(idea: BusinessIdea): Promise<RelevanceResponse> {
    try {
      console.log("[v0] Starting business idea analysis with Relevance API")

      const inputsResult = await this.makeRequest("/studio/myob-inputs/trigger_limited", {
        idea_title: idea.ideaTitle,
        one_liner: idea.oneLiner,
        sector: idea.sector,
        stage: idea.stage,
        problem: idea.problem,
        solution: idea.solution,
        target_customer: idea.target,
      })

      console.log("[v0] Inputs processed successfully")

      // For now, return a mock response to test the flow
      return {
        success: true,
        data: {
          analysisId: `analysis_${Date.now()}`,
          results: {
            inputs: inputsResult,
            domainGrading: { score: 85, feedback: "Strong market potential" },
            masterSummary: {
              summary: "Innovative solution with strong market fit",
              strengths: ["Clear value proposition", "Large market"],
              risks: ["Competition", "Execution challenges"],
            },
            gtmStrategy: {
              channels: ["Digital marketing", "Partnerships"],
              timeline: "6-month rollout",
            },
            investorMatching: {
              matches: [
                { name: "TechVentures", fit: 92, focus: "Early stage tech" },
                { name: "Innovation Capital", fit: 88, focus: "B2B solutions" },
              ],
            },
            pitchDeck: { slides: 12, key_points: ["Problem", "Solution", "Market"] },
            elevatorPitch: {
              pitch: "We solve [problem] for [target] by [solution]",
              duration: "30 seconds",
            },
          },
        },
      }
    } catch (error) {
      console.error("[v0] API Error:", error)

      let errorMessage = "Unknown error occurred"
      if (error instanceof Error) {
        if (error.message.includes("401") || error.message.includes("403")) {
          errorMessage = "Invalid API key. Please check your Relevance API credentials."
        } else if (error.message.includes("429")) {
          errorMessage = "Rate limit exceeded. Please wait a moment and try again."
        } else if (error.message.includes("500")) {
          errorMessage = "Server error. Please try again in a few minutes."
        } else if (error.message.includes("network") || error.message.includes("fetch")) {
          errorMessage = "Network error. Please check your connection and try again."
        } else {
          errorMessage = error.message
        }
      }

      return {
        success: false,
        error: errorMessage,
      }
    }
  }
}
