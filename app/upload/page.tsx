"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { UploadSection } from "@/components/upload-section"
import { AnalysisResults } from "@/components/analysis-results"

export default function UploadPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisData, setAnalysisData] = useState<any>(null)

  const handleAnalyze = async (files: Record<string, File[]>) => {
    setIsAnalyzing(true)
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 3500))

    // Mock analysis response
    setAnalysisData({
      overview: {
        type: "Microservices Architecture",
        modules: ["Order Service", "Payment Gateway", "User Auth", "Notification Engine"],
        tech: ["Node.js", "PostgreSQL", "Redis", "Docker"],
      },
      risks: [
        { level: "high", title: "Potential Deadlock", desc: "Circular retry logic in Payment Gateway under load." },
        { level: "medium", title: "Unencrypted PII", desc: "User email visible in notification logs." },
      ],
    })
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen font-sans bg-[#0B1020] text-gray-200 selection:bg-accent/30 selection:text-accent-foreground">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full"></div>
      </div>

      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-[10px] font-mono tracking-widest uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            System Analysis Engine v3.0
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
            Upload Your Project & <br className="hidden md:block" />
            Let AI Explain It
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload code, database schemas, screenshots, or zipped folders. CodeovAi will analyze and generate a
            structured explanation of your system.
          </p>
        </section>

        <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

        <AnalysisResults isAnalyzing={isAnalyzing} data={analysisData} />
      </main>

      {/* Footer-like bottom area */}
      <div className="py-12 px-6 border-t border-white/5 bg-secondary/20 mt-20">
        <div className="max-w-7xl mx-auto flex justify-center">
          <p className="text-sm text-muted-foreground font-mono">
            &copy; 2026 CODEOVAI ENGINE. SECURE ENCRYPTED ANALYSIS.
          </p>
        </div>
      </div>
    </div>
  )
}
