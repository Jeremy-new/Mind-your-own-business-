import { Button } from "@/components/ui/button"
import { Brain, Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold">MYOB</span>
            <span className="text-xs text-muted-foreground -mt-1">Mind Your Own Business</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#tools" className="text-sm font-medium hover:text-primary transition-colors">
            Tools
          </a>
          <a href="#workflow" className="text-sm font-medium hover:text-primary transition-colors">
            How It Works
          </a>
          <a href="#start" className="text-sm font-medium hover:text-primary transition-colors">
            Get Started
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden md:inline-flex">
            Already Smart?
          </Button>
          <Button>Get Smart Now</Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
