"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Upload, Cpu, Database, CheckCircle2, AlertTriangle, FileCode } from "lucide-react"

interface DocStep {
  id: string
  title: string
  description: string
  details: string[]
  image: string
  imageAlt: string
}

const docSteps: DocStep[] = [
  {
    id: "upload",
    title: "Step 1: Upload Your Project Files",
    description:
      "Begin by uploading your codebase, database schemas, API logs, and UI screenshots to CodeovAi's secure analysis environment.",
    details: [
      "Supports multiple file formats: Python, JavaScript, Go, Rust, C++, SQL schemas, JSON logs, and PNG/JPG screenshots",
      "Drag and drop interface with real-time validation",
      "Files are encrypted and processed in isolated containers",
      "Upload up to 500MB per analysis session",
    ],
    image: "/file-upload-interface-dark-theme.jpg",
    imageAlt: "Upload interface showing drag and drop zones for code files",
  },
  {
    id: "analyze",
    title: "Step 2: AI Analyzes Your System",
    description:
      "CodeovAi's Gemini 3-powered engine performs deep contextual analysis across your entire architecture.",
    details: [
      "Parses code structure and identifies key modules and dependencies",
      "Infers database relationships from schema and query patterns",
      "Maps API communication flows from log traces",
      "Correlates UI behavior with backend implementation",
      "Analysis typically completes in 2-5 minutes for medium-sized projects",
    ],
    image: "/ai-analysis-progress-dashboard-with-graphs.jpg",
    imageAlt: "Analysis dashboard showing AI processing different system components",
  },
  {
    id: "results",
    title: "Step 3: Review System Insights",
    description:
      "Receive comprehensive architectural insights, risk assessments, and safe modification recommendations.",
    details: [
      "System overview with module dependency graph",
      "Identified architectural patterns and design decisions",
      "Detected risks: deadlocks, race conditions, security vulnerabilities",
      "Safe modification zones highlighted in green",
      "Export results as PDF or interactive HTML report",
    ],
    image: "/analysis-results-dashboard-with-risk-indicators.jpg",
    imageAlt: "Results panel showing system insights and risk indicators",
  },
  {
    id: "interact",
    title: "Step 4: Ask Questions & Explore",
    description:
      "Use the interactive chat to dive deeper into specific architectural decisions or ask clarifying questions.",
    details: [
      "Ask natural language questions about any part of your system",
      "Get instant explanations with code references",
      "Request impact analysis for proposed changes",
      "Generate architectural diagrams on demand",
      "All responses cite specific files and line numbers",
    ],
    image: "/chat-interface-with-code-references.jpg",
    imageAlt: "Interactive chat interface with code snippet references",
  },
]

export function DocumentationSection() {
  const [expandedStep, setExpandedStep] = useState<string | null>(null)
  const [activeNav, setActiveNav] = useState<string>("upload")
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id.replace("step-", "")
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(id))
            setActiveNav(id)
          } else {
            setVisibleSections((prev) => {
              const next = new Set(prev)
              next.delete(id)
              return next
            })
          }
        })
      },
      { threshold: 0.3, rootMargin: "-100px 0px -50% 0px" },
    )

    docSteps.forEach((step) => {
      const element = document.getElementById(`step-${step.id}`)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const toggleStep = (stepId: string) => {
    setExpandedStep(expandedStep === stepId ? null : stepId)
  }

  const scrollToStep = (stepId: string) => {
    setActiveNav(stepId)
    const element = document.getElementById(`step-${stepId}`)
    element?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="docs" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">Documentation</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">How CodeovAi Works</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Step-by-step explanations, screenshots, and examples for understanding the analysis process.
          </p>
        </div>

        {/* Overview Card */}
        <div className="mb-12 p-8 glass-card rounded-2xl border-l-4 border-accent animate-scale-in">
          <h4 className="text-2xl font-bold mb-4 text-white">System Overview</h4>
          <p className="text-muted-foreground leading-relaxed mb-4">
            CodeovAi uses advanced AI to analyze your entire technology stack - from backend code to database schemas,
            API logs, and user interfaces. The engine identifies patterns, dependencies, risks, and safe modification
            zones that would take human architects weeks to uncover manually.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="flex items-start gap-3">
              <Upload className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm mb-1">Multi-Modal Input</div>
                <div className="text-xs text-muted-foreground">Code, schemas, logs, and screenshots</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm mb-1">Deep AI Analysis</div>
                <div className="text-xs text-muted-foreground">Gemini 3-powered reasoning engine</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm mb-1">Actionable Insights</div>
                <div className="text-xs text-muted-foreground">Risks, dependencies, and safe edits</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Navigation */}
        <div className="sticky top-20 z-40 mb-8 bg-background/80 backdrop-blur-md border border-border/50 rounded-xl p-2 flex gap-2 overflow-x-auto shadow-lg">
          {docSteps.map((step) => (
            <button
              key={step.id}
              onClick={() => scrollToStep(step.id)}
              className={`flex-1 min-w-[120px] px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeNav === step.id
                  ? "bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              {step.title.split(":")[0]}
            </button>
          ))}
        </div>

        {/* Step-by-Step Sections */}
        <div className="space-y-8">
          {docSteps.map((step, index) => (
            <div
              key={step.id}
              id={`step-${step.id}`}
              className="scroll-mt-32 animate-slide-in-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Step Header */}
              <button
                onClick={() => toggleStep(step.id)}
                className={`w-full text-left p-6 glass-card rounded-2xl hover:border-primary/30 transition-all duration-300 group ${
                  expandedStep === step.id ? "border-accent/30 animate-glow-pulse" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">{index + 1}</span>
                      </div>
                      <h4 className="text-xl font-bold text-white">{step.title}</h4>
                    </div>
                    <p className="text-muted-foreground leading-relaxed ml-11">{step.description}</p>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${
                      expandedStep === step.id ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {/* Expandable Content */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedStep === step.id ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
                }`}
              >
                <div className="space-y-6">
                  {/* Screenshot */}
                  <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/20 group cursor-pointer hover:border-accent/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent/10">
                    <img
                      src={step.image || "/placeholder.svg"}
                      alt={step.imageAlt}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-xs font-mono text-accent bg-accent/10 border border-accent/20 rounded px-2 py-1 inline-block">
                          {step.imageAlt}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Details List */}
                  <div className="p-6 glass-card rounded-xl">
                    <h5 className="font-bold mb-4 text-white flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-accent" />
                      Key Details
                    </h5>
                    <ul className="space-y-3">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Callout Box */}
                  {index === 1 && (
                    <div className="p-6 border-l-4 border-accent bg-accent/5 rounded-r-xl animate-fade-in">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-sm mb-2 text-white">Pro Tip</div>
                          <div className="text-sm text-muted-foreground leading-relaxed">
                            For best results, include configuration files (docker-compose.yml, .env examples) and API
                            documentation. This helps CodeovAi understand your intended architecture.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 p-12 glass-card rounded-2xl text-center relative overflow-hidden hover:border-accent/20 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-50"></div>
          <div className="relative z-10">
            <h4 className="text-3xl font-bold mb-4 text-white">Ready to Analyze Your System?</h4>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              Upload your project files and let CodeovAi reveal the hidden architecture in minutes.
            </p>
            <a
              href="/upload"
              className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-lg font-bold hover:opacity-90 transition-all"
            >
              Start Analysis Now <Upload className="w-5 h-5" />
            </a>
          </div>
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent/10 blur-3xl rounded-full"></div>
          <div className="absolute -top-8 -left-8 w-40 h-40 bg-primary/10 blur-3xl rounded-full"></div>
        </div>
      </div>
    </section>
  )
}
