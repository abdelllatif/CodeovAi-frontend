import { Terminal, ArrowRight } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0B1020]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">CodeovAi</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {/* <CHANGE> Added link to docs page */}
          <Link href="/docs" className="hover:text-foreground transition-colors">
            Documentation
          </Link>
          <Link href="/#input" className="hover:text-foreground transition-colors">
            Architecture
          </Link>
          <Link href="/#explain" className="hover:text-foreground transition-colors">
            Engine
          </Link>
          <Link href="/#why" className="hover:text-foreground transition-colors">
            Reasoning
          </Link>
        </div>
        <Link
          href="/upload"
          className="bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          Analyze Project <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </nav>
  )
}
