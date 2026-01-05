import { Play } from "lucide-react"

export function VideoSection() {
  return (
    <section id="video" className="py-20 px-6 bg-secondary/20 scroll-mt-20 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">Video Demo</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Watch CodeovAi in Action</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how CodeovAi analyzes complex systems in real-time and provides actionable insights.
          </p>
        </div>

        {/* Video Player Placeholder */}
        <div className="relative aspect-video rounded-2xl border border-border/50 bg-secondary/40 backdrop-blur-sm overflow-hidden group cursor-pointer hover:border-accent/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-accent/20">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

          {/* Placeholder Thumbnail */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center group-hover:bg-accent/30 transition-colors backdrop-blur-sm">
              <Play className="w-10 h-10 text-accent ml-1" />
            </div>
          </div>

          {/* Video would be embedded here */}
          <img
            src="/placeholder.svg?key=hgt2y"
            alt="CodeovAi Demo Video Thumbnail"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            For more details and step-by-step explanations, see the documentation below.
          </p>
        </div>
      </div>
    </section>
  )
}
