"use client"

import { Play, BookOpen } from "lucide-react"

interface HeroSelectionProps {
  onSelectVideo: () => void
  onSelectDocs: () => void
}

export function HeroSelection({ onSelectVideo, onSelectDocs }: HeroSelectionProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {/* Video Demo Card */}
      <button
        onClick={onSelectVideo}
        className="group relative p-8 glass-card rounded-2xl hover:border-accent/30 transition-all duration-300 text-left overflow-hidden animate-slide-in-bottom"
        style={{ animationDelay: "100ms" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
            <Play className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Watch the Demo</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            See CodeovAi in action with a comprehensive video walkthrough of the analysis engine.
          </p>
          <div className="text-accent text-sm font-medium">Watch video →</div>
        </div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>

      {/* Documentation Card */}
      <button
        onClick={onSelectDocs}
        className="group relative p-8 glass-card rounded-2xl hover:border-primary/30 transition-all duration-300 text-left overflow-hidden animate-slide-in-bottom"
        style={{ animationDelay: "200ms" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-white">Read Documentation</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Explore step-by-step guides, screenshots, and detailed explanations of how the system works.
          </p>
          <div className="text-primary text-sm font-medium">Read docs →</div>
        </div>
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>
    </div>
  )
}
