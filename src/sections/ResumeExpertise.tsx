'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const expertiseItems = [
  { num: '01', title: 'Full Stack Web Development', icon: '⚡' },
  { num: '02', title: 'Cloud Infrastructure & DevOps', icon: '☁' },
  { num: '03', title: 'Data Structures & Algorithms', icon: '🧮' },
  { num: '04', title: 'Generative AI & LLMs', icon: '🤖' },
  { num: '05', title: 'System Design', icon: '🏗' },
  { num: '06', title: 'Open Source Contribution', icon: '🔓' },
]

export default function ResumeExpertise() {
  const sectionRef = useRef<HTMLElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [scrambledNums, setScrambledNums] = useState<string[]>(expertiseItems.map(() => '00'))

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Sticky sidebar
      if (sidebarRef.current && window.innerWidth >= 768) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 100px',
          end: 'bottom bottom',
          pin: sidebarRef.current,
          pinSpacing: false,
        })
      }

      // Expertise items stagger animation
      itemsRef.current.forEach((item, i) => {
        if (!item) return
        gsap.fromTo(
          item,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )

        // Scramble effect
        ScrollTrigger.create({
          trigger: item,
          start: 'top 80%',
          onEnter: () => {
            const targetNum = expertiseItems[i].num
            let iterations = 0
            const interval = setInterval(() => {
              setScrambledNums((prev) => {
                const next = [...prev]
                next[i] =
                  iterations > 8
                    ? targetNum
                    : String.fromCharCode(48 + Math.floor(Math.random() * 10)) +
                      String.fromCharCode(48 + Math.floor(Math.random() * 10))
                return next
              })
              iterations++
              if (iterations > 10) clearInterval(interval)
            }, 40)
          },
          once: true,
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 bg-[#050505] min-h-screen"
    >
      <div className="max-w-[1280px] mx-auto px-6 py-24 md:py-32">
        {/* Section label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="text-emerald-400 font-mono text-sm">$</span>
          <span className="text-xs uppercase tracking-widest text-[#525252] font-mono">
            cat about.md
          </span>
          <span className="flex-1 h-px bg-[#1a1a1a] ml-4" />
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Sticky Sidebar — Terminal card */}
          <div className="md:w-[35%]">
            <div
              ref={sidebarRef}
              className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden"
            >
              {/* Terminal title bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#111] border-b border-[#1a1a1a]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs text-[#525252] font-mono">profile.json</span>
              </div>

              <div className="p-6 space-y-4 font-mono text-sm">
                <div>
                  <span className="text-[#525252]">{'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"name"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-emerald-400">"Chirag Singh"</span>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"role"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-emerald-400">"Full Stack Developer"</span>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"location"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-emerald-400">"Noida, India"</span>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"email"</span>
                  <span className="text-[#525252]">: </span>
                  <a href="mailto:csronly4@gmail.com" className="text-cyan-400 hover:underline">"csronly4@gmail.com"</a>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"phone"</span>
                  <span className="text-[#525252]">: </span>
                  <a href="tel:+918490971150" className="text-cyan-400 hover:underline">"+91-8490971150"</a>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"education"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-emerald-400">"B.E. Computer Engineering"</span>
                  <span className="text-[#525252]">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"certs"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-[#f59e0b]">10</span>
                  <span className="text-[#525252]">,</span>
                  <span className="text-[#525252] ml-2">// OCI Certified</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#a78bfa]">"available"</span>
                  <span className="text-[#525252]">: </span>
                  <span className="text-emerald-400">true</span>
                </div>
                <div>
                  <span className="text-[#525252]">{'}'}</span>
                </div>
              </div>

              {/* Social links */}
              <div className="px-6 pb-5 flex flex-wrap gap-2 font-mono">
                <a href="https://linkedin.com/in/chirag-rajput-297289119" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#111] border border-[#1a1a1a] rounded-md text-xs text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all">
                  linkedin
                </a>
                <a href="https://github.com/RajputChirag27" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#111] border border-[#1a1a1a] rounded-md text-xs text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all">
                  github
                </a>
                <a href="https://leetcode.com/RajputChirag27" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-[#111] border border-[#1a1a1a] rounded-md text-xs text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all">
                  leetcode
                </a>
              </div>
            </div>
          </div>

          {/* Expertise List */}
          <div className="md:w-[65%] space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#525252] font-mono mb-6">
              <span className="text-emerald-400/60">//</span> Areas of Expertise
            </h3>
            {expertiseItems.map((item, i) => (
              <div
                key={item.num}
                ref={(el) => { itemsRef.current[i] = el }}
                className="group flex items-center gap-5 py-5 border-b border-[#1a1a1a] hover:border-emerald-400/20 transition-colors cursor-default"
              >
                <span className="text-2xl md:text-3xl font-black text-[#1a1a1a] group-hover:text-emerald-400/30 transition-colors font-mono tracking-tighter w-12">
                  {scrambledNums[i]}
                </span>
                <span className="text-lg md:text-xl font-semibold text-[#d1d5db] group-hover:text-white transition-colors tracking-tight">
                  {item.title}
                </span>
                <svg
                  className="w-4 h-4 ml-auto text-[#1a1a1a] group-hover:text-emerald-400 group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

