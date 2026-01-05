import { Navbar } from "@/components/navbar"
import { Play, BookOpen, ChevronRight, CheckCircle2, Info } from "lucide-react"

export default function DocumentationPage() {
  return (
    <div className="min-h-screen font-sans bg-[#0B1020] text-gray-200 selection:bg-accent/30 selection:text-accent-foreground">
      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Choice Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <a
            href="#video"
            className="group relative glass-card p-10 rounded-2xl flex flex-col items-center text-center transition-all hover:scale-[1.02] overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-20" />
              <Play className="w-10 h-10 text-primary group-hover:text-accent transition-colors" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Watch the Demo</h2>
            <p className="text-muted-foreground text-sm max-w-[280px]">
              A 2-minute walkthrough of CodeovAi reasoning engine in action.
            </p>
          </a>

          <a
            href="#docs"
            className="group relative glass-card p-10 rounded-2xl flex flex-col items-center text-center transition-all hover:scale-[1.02] overflow-hidden"
          >
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6 relative">
              <BookOpen className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Read Documentation</h2>
            <p className="text-muted-foreground text-sm max-w-[280px]">
              Deep-dive into step-by-step technical guides and system flows.
            </p>
          </a>
        </div>

        {/* Video Section */}
        <section id="video" className="mb-32 scroll-mt-32">
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
            <img
              src="/codeovai-dashboard-interface-demo-video-thumbnail.jpg"
              alt="Video Demo Thumbnail"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <button className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-24 h-24 rounded-full bg-accent/90 flex items-center justify-center shadow-[0_0_50px_-12px_rgba(61,242,230,0.5)] hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-background ml-1" />
              </div>
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <Info className="w-4 h-4 text-accent" />
            <p>For more details, see the documentation below.</p>
          </div>
        </section>

        {/* Documentation Content */}
        <section id="docs" className="scroll-mt-32">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white font-space">
              CodeovAi Documentation
            </h1>
            <p className="text-lg text-muted-foreground">
              Step-by-step explanations, screenshots, and examples for better understanding.
            </p>
          </div>

          {/* Overview Card */}
          <div className="glass-card p-10 rounded-2xl border-l-4 border-l-accent mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-accent" />
              System Overview
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              CodeovAi operates by synthesizing multiple context streams—codebase history, database schemas, API
              contracts, and UI traces—into a unified architectural graph. This allows the engine to reason across
              layers, identifying intent and side effects that traditional linters or AI models miss.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#11162A]/50 p-4 rounded-lg border border-white/5">
                <div className="text-accent text-[10px] font-mono mb-1 uppercase tracking-widest">Core Purpose</div>
                <div className="text-sm font-medium">Extracting intent from technical complexity.</div>
              </div>
              <div className="bg-[#11162A]/50 p-4 rounded-lg border border-white/5">
                <div className="text-primary text-[10px] font-mono mb-1 uppercase tracking-widest">AI Highlight</div>
                <div className="text-sm font-medium">Zero-hallucination cross-referencing.</div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-24">
            {[
              {
                step: "01",
                title: "Inference-Driven Ingestion",
                desc: "Upload project files, connect your DB, or provide API logs. CodeovAi parses the raw data into a structured system map.",
                img: "/system-architecture-diagram-flow.jpg",
              },
              {
                step: "02",
                title: "Cross-Layer Reasoning",
                desc: "The engine analyzes the relationship between frontend actions and backend state changes, identifying hidden bottlenecks.",
                img: "/database-schema-relationship-graph.jpg",
              },
              {
                step: "03",
                title: "Automated Architectural Audits",
                desc: "CodeovAi generates a full report on system health, modernization risks, and safe modification paths.",
                img: "/ai-analysis-report-dashboard.jpg",
              },
            ].map((item, i) => (
              <div key={i} className="group grid lg:grid-cols-2 gap-12 items-center">
                <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center gap-2 text-accent font-mono text-sm mb-4">
                    <span className="w-8 h-[1px] bg-accent" />
                    STEP {item.step}
                  </div>
                  <h3 className="text-3xl font-bold mb-6 text-white leading-tight">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">{item.desc}</p>
                  <button className="flex items-center gap-2 text-sm font-bold text-accent hover:gap-3 transition-all">
                    LEARN MORE <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative group/img">
                  <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover/img:opacity-100 transition-opacity" />
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 group-hover/img:scale-[1.02]">
                    <img src={item.img || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-secondary/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm text-muted-foreground font-mono">
            &copy; 2026 CODEOVAI ENGINE. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Github
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
