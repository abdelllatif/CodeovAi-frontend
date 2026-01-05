import { Navbar } from "@/components/navbar"
import { Cpu, Database, FileCode, Layers, Search, ShieldCheck, Zap, ArrowRight, Activity } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans bg-[#0B1020] text-gray-200">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3DF2E6]/20 bg-[#3DF2E6]/5 text-[#3DF2E6] text-[10px] font-mono mb-8 tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3DF2E6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3DF2E6]"></span>
            </span>
            SYSTEM REASONING ENGINE v3.0
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white leading-[1.1]">
            Understand Any System. <br className="hidden md:block" />
            Instantly.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            CodeovAi is an AI engine that analyzes code, databases, APIs, and interfaces to explain how complex systems
            really work.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/docs"
              className="w-full sm:w-auto bg-foreground text-background px-8 py-4 rounded-lg font-bold text-lg hover:bg-foreground/90 transition-all flex items-center justify-center gap-2"
            >
              See How It Works <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Abstract System Diagram */}
        <div className="max-w-6xl mx-auto mt-20 relative px-4">
          <div className="aspect-[21/9] rounded-2xl border border-border/50 bg-secondary/30 backdrop-blur-sm flex items-center justify-center p-8 overflow-hidden">
            <svg viewBox="0 0 800 300" className="w-full h-full opacity-60">
              <defs>
                <linearGradient id="grad-accent" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3DF2E6" stopOpacity="0" />
                  <stop offset="50%" stopColor="#3DF2E6" stopOpacity="1" />
                  <stop offset="100%" stopColor="#3DF2E6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Blocks */}
              <rect x="50" y="100" width="120" height="100" rx="8" className="fill-muted/20 stroke-border/50" />
              <rect x="250" y="50" width="120" height="100" rx="8" className="fill-muted/20 stroke-border/50" />
              <rect x="250" y="150" width="120" height="100" rx="8" className="fill-muted/20 stroke-border/50" />
              <rect x="450" y="100" width="120" height="100" rx="8" className="fill-border/50 stroke-border/50" />
              <rect x="630" y="100" width="120" height="100" rx="8" className="fill-accent/10 stroke-accent/30" />

              {/* Flow Lines */}
              <path d="M170 150 L250 100" className="stroke-muted-foreground/30 fill-none" strokeWidth="1" />
              <path d="M170 150 L250 200" className="stroke-muted-foreground/30 fill-none" strokeWidth="1" />
              <path d="M370 100 L450 150" className="stroke-muted-foreground/30 fill-none" strokeWidth="1" />
              <path d="M370 200 L450 150" className="stroke-muted-foreground/30 fill-none" strokeWidth="1" />
              <path d="M570 150 L630 150" className="stroke-accent fill-none animate-flow" strokeWidth="2" />

              <text x="110" y="155" textAnchor="middle" className="fill-foreground text-[10px] font-mono">
                CODE
              </text>
              <text x="310" y="105" textAnchor="middle" className="fill-foreground text-[10px] font-mono">
                DATABASE
              </text>
              <text x="310" y="205" textAnchor="middle" className="fill-foreground text-[10px] font-mono">
                API
              </text>
              <text x="510" y="155" textAnchor="middle" className="fill-foreground text-[10px] font-mono">
                LOGS
              </text>
              <text x="690" y="155" textAnchor="middle" className="fill-accent text-[10px] font-mono">
                REASONING
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Input Section */}
      <section id="input" className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">Ingestion Engine</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Unify Your Intelligence</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileCode, title: "Backend Code", desc: "Native analysis of Python, JS, Go, Rust, and C++." },
              { icon: Database, title: "Database Schema", desc: "Inference of relationships and query patterns." },
              { icon: Activity, title: "API Logs", desc: "Mapping real-time data flows and bottlenecks." },
              { icon: Layers, title: "Interfaces", desc: "Analyzing UI logic from raw screenshots." },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 rounded-xl group">
                <item.icon className="w-10 h-10 text-primary mb-6 group-hover:text-accent transition-colors" />
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explanation Section */}
      <section id="explain" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-600/10 blur-3xl rounded-full"></div>
            <div className="relative glass-card p-4 rounded-2xl aspect-square flex flex-col gap-4 bg-[#11162A]/50">
              <div className="flex-1 border border-border/50 rounded-lg bg-background/50 p-6 font-mono text-xs text-muted-foreground overflow-hidden">
                <div className="mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/50"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/50"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/50"></span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 bg-muted/50 rounded"></div>
                  <div className="h-2 w-1/2 bg-muted/50 rounded"></div>
                  <div className="h-2 w-5/6 bg-muted/50 rounded"></div>
                  <div className="h-2 w-2/3 bg-muted/50 rounded"></div>
                  <div className="h-2 w-3/4 bg-muted/50 rounded"></div>
                  <div className="h-2 w-1/2 bg-accent/30 rounded animate-pulse"></div>
                  <div className="h-2 w-5/6 bg-muted/50 rounded"></div>
                </div>
              </div>
              <div className="h-1/3 border border-[#3DF2E6]/20 rounded-lg bg-[#3DF2E6]/5 p-4 relative overflow-hidden">
                <div className="text-[#3DF2E6] text-[10px] font-mono mb-2 uppercase tracking-tight">
                  AI Interpretation
                </div>
                <p className="text-gray-300 text-xs leading-relaxed">
                  The order-service communicates with the payment-gateway via a sidecar proxy. A potential deadlock
                  exists in the retry logic during peak load.
                </p>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-accent/10 blur-2xl rounded-full"></div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">Deep Inference</h2>
            <h3 className="text-4xl font-bold mb-8 tracking-tight">What CodeovAi Explains</h3>
            <div className="space-y-10">
              {[
                {
                  title: "System Intention",
                  desc: "Not just what the code says, but what the business logic aims to achieve.",
                },
                {
                  title: "Hidden Architecture",
                  desc: "Reveals implicit dependencies and legacy bottlenecks humans often miss.",
                },
                {
                  title: "Safe Modification",
                  desc: "Predicts the ripple effect of any change across the entire stack.",
                },
              ].map((feature, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                    <span className="text-accent font-bold font-mono">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reasoning Power */}
      <section id="why" className="py-24 px-6 bg-secondary/30 relative">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">Gemini 3 Powered</h2>
          <h3 className="text-4xl font-bold mb-6">Built for Massive Context</h3>
          <p className="text-muted-foreground text-lg">
            Traditional AI chats focus on snippets. CodeovAi reasons across the entire architectural spectrum.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Long-Context Reasoning",
              desc: "Maintains architectural state across millions of lines of code and schemas.",
            },
            {
              title: "Multimodal Synthesis",
              desc: "Combines visual UI traces with backend logs for full-stack understanding.",
            },
            {
              title: "Zero Hallucination",
              desc: "Cross-references every inference against the actual source of truth.",
            },
          ].map((card, i) => (
            <div key={i} className="p-8 border border-border/50 bg-background/50 rounded-xl">
              <Zap className="w-8 h-8 text-accent mb-6" />
              <h4 className="text-xl font-bold mb-4">{card.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">Enterprise Applications</h2>
            <h3 className="text-3xl font-bold">Solving Real Engineering Debt</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Layers,
                title: "Legacy Modernization",
                desc: "Extract business rules from 20-year-old monoliths without documentation.",
              },
              {
                icon: Search,
                title: "System Audits",
                desc: "Automatically map architecture for compliance and security reviews.",
              },
              {
                icon: Zap,
                title: "Developer Onboarding",
                desc: "Reduce ramp-up time from months to days by providing an interactive map.",
              },
              {
                icon: ShieldCheck,
                title: "Risk Mitigation",
                desc: "Identify architectural vulnerabilities before they hit production.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-8 glass-card rounded-xl">
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Statement */}
      <section className="py-40 px-6 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-[0.03]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/40 leading-tight">
            CodeovAi doesn’t read code. <br />
            It understands systems.
          </h2>
          <p className="text-muted-foreground text-xl max-w-xl mx-auto mb-12">
            The era of manual architectural archeology is over.
          </p>
          <a
            href="/docs"
            className="bg-foreground text-background px-10 py-5 rounded-lg font-bold text-lg hover:opacity-90 transition-all inline-block"
          >
            See How It Works
          </a>
        </div>

        {/* Subtle moving particles placeholder */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none opacity-20 overflow-hidden">
          <div className="flex justify-around items-end h-full">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-px bg-accent h-1/4 animate-pulse"
                style={{ animationDelay: `${i * 0.5}s`, height: `${Math.random() * 100}%` }}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-secondary/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tight text-white">CodeovAi</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Documentation
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Security
            </a>
          </div>
          <div className="text-sm text-muted-foreground font-mono">
            &copy; 2026 CODEOVAI ENGINE. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  )
}
