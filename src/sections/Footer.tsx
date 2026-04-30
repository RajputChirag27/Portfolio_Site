'use client'

export default function Footer() {
  return (
    <footer className="relative z-20 bg-[#050505] border-t border-[#1a1a1a] py-6">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-xs text-[#525252]">
        <div>
          <span className="text-emerald-400/60">{'>'}</span> © 2026 Chirag Singh. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span>built_with: <span className="text-[#6b7280]">React + TypeScript + Canvas</span></span>
          <span className="w-1 h-1 rounded-full bg-[#1a1a1a]" />
          <span>designed_for: <span className="text-emerald-400/60">excellence</span></span>
        </div>
      </div>
    </footer>
  )
}

