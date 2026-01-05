"use client"

import {
  Terminal,
  Share2,
  Download,
  AlertTriangle,
  ShieldCheck,
  Activity,
  Layers,
  Cpu,
  Server,
  Globe,
  DnaIcon as DbIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisResultsProps {
  isAnalyzing: boolean
  data: any
}

export function AnalysisResults({ isAnalyzing, data }: AnalysisResultsProps) {
  const hasResults = !!data

  return (
    <section className="glass-card rounded-3xl overflow-hidden min-h-[400px] flex flex-col transition-all duration-700">
      <div className="p-6 border-b border-white/5 bg-secondary/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-bold text-white uppercase tracking-wider font-mono">System Reasoning Output</h2>
        </div>
        {hasResults && !isAnalyzing && (
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-muted-foreground hover:text-accent">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-muted-foreground hover:text-accent">
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 p-8 flex flex-col items-center justify-center relative overflow-hidden">
        {!isAnalyzing && !hasResults && (
          <div className="max-w-md space-y-6 text-center animate-in fade-in duration-700">
            <div className="w-20 h-20 bg-accent/5 rounded-full border border-accent/10 flex items-center justify-center mx-auto">
              <Terminal className="w-8 h-8 text-accent/40" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">No analysis yet</h3>
              <p className="text-muted-foreground leading-relaxed">
                Results will appear here once you upload your files and initiate the AI analysis process.
              </p>
            </div>
          </div>
        )}

        {isAnalyzing && (
          <div className="space-y-8 max-w-md w-full animate-in zoom-in-95 duration-500 text-center">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 border-4 border-accent/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Terminal className="w-8 h-8 text-accent" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white animate-pulse">Analyzing system...</h3>
              <div className="space-y-2">
                <div className="text-xs font-mono text-accent/60 uppercase tracking-widest">Processing Context</div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent animate-[loading_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-mono">
                [REASONING] Mapping data flows across 4 services...
              </p>
            </div>
          </div>
        )}

        {hasResults && !isAnalyzing && (
          <div className="w-full h-full animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: System Overview & Tech Stack */}
              <div className="lg:col-span-1 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent">
                    <Layers className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest">System Overview</span>
                  </div>
                  <div className="glass-card p-6 rounded-2xl bg-white/5">
                    <h4 className="text-2xl font-bold text-white mb-2">{data.overview.type}</h4>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {data.overview.tech.map((t: string) => (
                        <span
                          key={t}
                          className="px-2 py-1 rounded bg-accent/10 border border-accent/20 text-accent text-[10px] font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Cpu className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest">Core Modules</span>
                  </div>
                  <div className="space-y-2">
                    {data.overview.modules.map((m: string) => (
                      <div
                        key={m}
                        className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-white/5"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm text-gray-300">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle & Right Column: Architecture & Risks */}
              <div className="lg:col-span-2 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent">
                    <Activity className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest">Architecture Analysis</span>
                  </div>
                  <div className="glass-card p-6 rounded-2xl min-h-[300px] bg-[#11162A]/50 flex items-center justify-center overflow-hidden relative">
                    {/* Placeholder for the animated flow diagram */}
                    <svg viewBox="0 0 600 240" className="w-full max-w-lg h-auto relative z-10">
                      <defs>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Connection Lines */}
                      <path d="M100 120 Q200 120 300 60" className="stroke-white/10 fill-none" strokeWidth="1" />
                      <path d="M100 120 Q200 120 300 180" className="stroke-white/10 fill-none" strokeWidth="1" />
                      <path d="M300 60 L500 120" className="stroke-white/10 fill-none" strokeWidth="1" />
                      <path d="M300 180 L500 120" className="stroke-white/10 fill-none" strokeWidth="1" />

                      {/* Animated Flow Dots */}
                      <circle r="2" className="fill-accent filter-[url(#glow)]">
                        <animateMotion dur="3s" repeatCount="indefinite" path="M100 120 Q200 120 300 60" />
                      </circle>
                      <circle r="2" className="fill-accent filter-[url(#glow)]">
                        <animateMotion dur="4s" repeatCount="indefinite" path="M100 120 Q200 120 300 180" />
                      </circle>
                      <circle r="2" className="fill-primary filter-[url(#glow)]">
                        <animateMotion dur="2.5s" repeatCount="indefinite" path="M300 60 L500 120" />
                      </circle>

                      {/* Nodes */}
                      <g transform="translate(75, 95)">
                        <rect width="50" height="50" rx="8" className="fill-secondary stroke-white/10" />
                        <Globe className="w-6 h-6 text-accent x-[13] y-[13]" />
                        <text y="65" x="25" textAnchor="middle" className="fill-muted-foreground text-[8px] font-mono">
                          CLIENT
                        </text>
                      </g>

                      <g transform="translate(275, 35)">
                        <rect width="50" height="50" rx="8" className="fill-secondary stroke-white/10" />
                        <Server className="w-6 h-6 text-primary x-[13] y-[13]" />
                        <text y="65" x="25" textAnchor="middle" className="fill-muted-foreground text-[8px] font-mono">
                          API
                        </text>
                      </g>

                      <g transform="translate(275, 155)">
                        <rect width="50" height="50" rx="8" className="fill-secondary stroke-white/10" />
                        <DbIcon className="w-6 h-6 text-primary x-[13] y-[13]" />
                        <text y="65" x="25" textAnchor="middle" className="fill-muted-foreground text-[8px] font-mono">
                          DB
                        </text>
                      </g>

                      <g transform="translate(475, 95)">
                        <rect width="50" height="50" rx="8" className="fill-accent/10 stroke-accent/40" />
                        <Cpu className="w-6 h-6 text-accent x-[13] y-[13]" />
                        <text y="65" x="25" textAnchor="middle" className="fill-accent text-[8px] font-mono">
                          AI ENGINE
                        </text>
                      </g>
                    </svg>

                    {/* Ambient Glows */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full animate-pulse delay-700"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-500">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-xs font-mono uppercase tracking-widest">Detected Risks</span>
                    </div>
                    {data.risks.map((risk: any, i: number) => (
                      <div key={i} className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              risk.level === "high" ? "bg-red-500" : "bg-amber-500",
                            )}
                          />
                          <h5 className="font-bold text-sm text-white">{risk.title}</h5>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{risk.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-green-500">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-xs font-mono uppercase tracking-widest">Safe Modifications</span>
                    </div>
                    <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 space-y-3">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Refactoring the <code className="text-green-400">OrderValidator</code> is isolated and low-risk.
                      </p>
                      <ul className="space-y-2">
                        {["Add unit tests to validation-service", "Expose health-check on port 8081"].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-[10px] text-gray-400">
                            <span className="text-green-500 mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Abstract background diagram */}
        <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none scale-150 origin-center">
          <svg viewBox="0 0 800 400" className="w-full h-full">
            <path
              d="M100 200 L300 100 L500 200 L700 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-accent"
            />
            <path
              d="M100 200 L300 300 L500 200 L700 300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-primary"
            />
            <circle cx="100" cy="200" r="10" fill="currentColor" className="text-accent" />
            <circle cx="300" cy="100" r="10" fill="currentColor" className="text-accent" />
            <circle cx="500" cy="200" r="10" fill="currentColor" className="text-accent" />
            <circle cx="700" cy="100" r="10" fill="currentColor" className="text-accent" />
          </svg>
        </div>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}
