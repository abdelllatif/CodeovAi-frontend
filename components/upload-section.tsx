"use client"

import { useState } from "react"
import { FolderArchive, Database, ImageIcon, FileText, Upload, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadSectionProps {
  onAnalyze: (files: Record<string, File[]>) => void
  isAnalyzing: boolean
}

const UPLOAD_CARDS = [
  {
    id: "project",
    icon: FolderArchive,
    title: "Project Folder / ZIP",
    description: "Upload your project folder or ZIP archive",
    accept: ".zip,.rar,.tar,.gz",
  },
  {
    id: "database",
    icon: Database,
    title: "Database Schema",
    description: "Upload database schema (SQL, DB export)",
    accept: ".sql,.json,.prisma",
  },
  {
    id: "images",
    icon: ImageIcon,
    title: "Screenshots / UI Images",
    description: "Upload screenshots of UI or admin panels",
    accept: "image/*",
  },
  {
    id: "notes",
    icon: FileText,
    title: "System Hints / Notes",
    description: "Add system hints or architectural notes",
    accept: ".txt,.md",
  },
]

export function UploadSection({ onAnalyze, isAnalyzing }: UploadSectionProps) {
  const [files, setFiles] = useState<Record<string, File[]>>({})

  const handleFileChange = (id: string, newFiles: FileList | null) => {
    if (!newFiles) return
    const fileArray = Array.from(newFiles)
    setFiles((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), ...fileArray],
    }))
  }

  const removeFile = (id: string, index: number) => {
    setFiles((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }))
  }

  const hasFiles = Object.values(files).some((f) => f.length > 0)

  return (
    <section className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UPLOAD_CARDS.map((card) => (
          <div key={card.id} className="space-y-4">
            <label
              className={cn(
                "glass-card flex flex-col items-center justify-center p-10 rounded-2xl cursor-pointer group border-dashed transition-all duration-500",
                files[card.id]?.length > 0 ? "border-accent/40 bg-accent/5 ring-1 ring-accent/20" : "border-white/10",
                isAnalyzing && "opacity-50 cursor-not-allowed pointer-events-none",
              )}
            >
              <input
                type="file"
                multiple
                className="hidden"
                accept={card.accept}
                disabled={isAnalyzing}
                onChange={(e) => handleFileChange(card.id, e.target.files)}
              />
              <card.icon
                className={cn(
                  "w-12 h-12 mb-4 transition-all duration-300",
                  files[card.id]?.length > 0
                    ? "text-accent scale-110"
                    : "text-primary group-hover:text-accent group-hover:scale-110",
                )}
              />
              <h3 className="text-xl font-bold mb-2 text-white">{card.title}</h3>
              <p className="text-sm text-muted-foreground text-center max-w-[250px]">{card.description}</p>
              <div className="mt-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium group-hover:bg-white/10 transition-colors">
                <Upload className="w-3 h-3" /> Select Files
              </div>
            </label>

            {/* File List */}
            {files[card.id]?.length > 0 && (
              <div className="grid grid-cols-1 gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                {files[card.id].map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-white/5 text-sm"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <card.icon className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="truncate text-gray-300">{file.name}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {(file.size / 1024 / 1024).toFixed(2)}MB
                      </span>
                    </div>
                    <button
                      onClick={() => removeFile(card.id, idx)}
                      className="p-1 hover:bg-white/10 rounded transition-colors text-muted-foreground hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={() => onAnalyze(files)}
          disabled={!hasFiles || isAnalyzing}
          className={cn(
            "px-12 py-4 rounded-xl font-bold text-lg transition-all shadow-xl flex items-center gap-3",
            hasFiles && !isAnalyzing
              ? "bg-white text-[#0B1020] hover:bg-[#3DF2E6] hover:scale-[1.02] shadow-accent/10"
              : "bg-white/5 text-muted-foreground cursor-not-allowed border border-white/10 shadow-none",
          )}
        >
          {isAnalyzing ? (
            <>
              Analyzing System <Loader2 className="w-5 h-5 animate-spin" />
            </>
          ) : (
            <>
              Upload & Analyze <Upload className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </section>
  )
}
