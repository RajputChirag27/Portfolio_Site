'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const fadeEls = section.querySelectorAll('.contact-fade')
      gsap.fromTo(
        fadeEls,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setMousePos({ x: x * 0.3, y: y * 0.3 })
  }

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 })

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 bg-[#050505] min-h-[60vh] flex items-center justify-center py-24 md:py-32"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative text-center px-6 max-w-2xl mx-auto">
        {/* Terminal-style CTA */}
        <div className="contact-fade bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden mb-10 text-left">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-[#525252] font-mono">contact.sh</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-3">
            <div>
              <span className="text-emerald-400">$</span>
              <span className="text-[#d1d5db] ml-2">echo "Let's build something amazing"</span>
            </div>
            <div className="text-[#6b7280]">
              Let's build something amazing
            </div>
            <div className="h-px bg-[#1a1a1a]" />
            <div>
              <span className="text-emerald-400">$</span>
              <span className="text-[#d1d5db] ml-2">cat availability.txt</span>
            </div>
            <div className="text-[#6b7280]">
              Open to Full-Time Web Development / Full Stack / Cloud roles.
              <br />
              <span className="text-emerald-400">Status: Available Immediately</span>
            </div>
            <div className="h-px bg-[#1a1a1a]" />
            <div>
              <span className="text-emerald-400">$</span>
              <span className="text-cyan-400 ml-2">mail -s "Hire Me" csronly4@gmail.com</span>
              <span className="inline-block w-[2px] h-[1em] bg-emerald-400 ml-1 animate-pulse align-middle" />
            </div>
          </div>
        </div>

        {/* Action button */}
        <a
          ref={buttonRef}
          href="mailto:csronly4@gmail.com"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
            transition: 'transform 0.15s ease-out',
          }}
          className="contact-fade inline-flex items-center gap-3 px-8 py-4 bg-emerald-400/10 border border-emerald-400/30 rounded-lg text-emerald-400 font-mono font-semibold hover:bg-emerald-400 hover:text-[#050505] transition-all duration-200 group"
        >
          <span>./send_email.sh</span>
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        {/* Social links */}
        <div className="contact-fade flex items-center justify-center gap-4 mt-8 font-mono text-xs">
          <a
            href="https://linkedin.com/in/chirag-rajput-297289119"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-md text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all"
          >
            linkedin
          </a>
          <a
            href="https://github.com/RajputChirag27"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-md text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all"
          >
            github
          </a>
          <a
            href="https://leetcode.com/RajputChirag27"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-md text-[#6b7280] hover:border-emerald-400/30 hover:text-emerald-400 transition-all"
          >
            leetcode
          </a>
        </div>
      </div>
    </section>
  )
}

