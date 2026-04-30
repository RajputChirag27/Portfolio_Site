'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroWebGL from './HeroWebGL'

gsap.registerPlugin(ScrollTrigger)

// Terminal-style typing animation hook
function useTypewriter(text: string, delay: number, speed = 40) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1))
          i++
        } else {
          setDone(true)
          clearInterval(interval)
        }
      }, speed)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timeout)
  }, [text, delay, speed])

  return { displayed, done }
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const canvasContainerRef = useRef<HTMLDivElement>(null)

  const role = useTypewriter('Full Stack Developer & Cloud Architect', 800, 35)
  const tagline = useTypewriter(
    'Building production-grade MERN applications on AWS & Oracle Cloud.',
    2200,
    25
  )

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const canvasContainer = canvasContainerRef.current
    if (!section || !text || !canvasContainer) return

    const ctx = gsap.context(() => {
      // Hero text elements fade in
      const fadeIns = text.querySelectorAll('.hero-fade')
      gsap.fromTo(
        fadeIns,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.2,
        }
      )

      // Slight parallax effect without pinning
      gsap.to(text, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden bg-[#050505]"
      style={{ zIndex: 10 }}
    >
      {/* Code Rain Canvas */}
      <div ref={canvasContainerRef} className="absolute inset-0 z-0">
        <HeroWebGL />
      </div>

      {/* Terminal-style overlay gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30" />

      {/* Hero Text — Terminal/Coder aesthetic */}
      <div
        ref={textRef}
        className="absolute bottom-[12%] left-[6%] md:left-[8%] z-20 max-w-2xl"
      >
        {/* Status badge */}
        <div className="hero-fade flex items-center gap-2.5 mb-5">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-mono font-medium">
            Available for Hire
          </span>
        </div>

        {/* Name — big, monospaced feel */}
        <div className="hero-fade mb-2">
          <span className="text-[#525252] font-mono text-sm">{'>'} </span>
          <h1 className="inline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            CHIRAG
          </h1>
        </div>
        <div className="hero-fade">
          <span className="text-[#525252] font-mono text-sm">{'>'} </span>
          <h1 className="inline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            SINGH
          </h1>
        </div>

        {/* Typing role */}
        <div className="hero-fade mt-6">
          <div className="flex items-start gap-2 font-mono">
            <span className="text-emerald-400 text-sm shrink-0">$</span>
            <p className="text-base md:text-lg text-[#c8d6e5] leading-relaxed">
              {role.displayed}
              {!role.done && <span className="inline-block w-[2px] h-[1em] bg-emerald-400 ml-0.5 animate-pulse align-middle" />}
            </p>
          </div>
        </div>

        {/* Typing tagline */}
        <div className="hero-fade mt-2">
          <div className="flex items-start gap-2 font-mono">
            <span className="text-[#525252] text-sm shrink-0">#</span>
            <p className="text-sm text-[#6b7280] leading-relaxed">
              {tagline.displayed}
              {role.done && !tagline.done && <span className="inline-block w-[2px] h-[1em] bg-[#525252] ml-0.5 animate-pulse align-middle" />}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="hero-fade flex items-center gap-4 mt-8">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group px-6 py-3 bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 rounded-lg text-sm font-mono font-semibold hover:bg-emerald-400 hover:text-[#050505] transition-all duration-200"
          >
            <span className="opacity-60 group-hover:opacity-100">./</span>view_profile
          </a>
          <a
            href="https://github.com/RajputChirag27"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-[#262626] text-[#a3a3a3] rounded-lg text-sm font-mono font-medium hover:border-[#525252] hover:text-white transition-all duration-200"
          >
            github --open
          </a>
        </div>
      </div>

      {/* Stats bar — terminal style */}
      <div className="absolute bottom-6 right-6 md:right-8 z-20 hidden md:block">
        <div className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#1a1a1a] rounded-lg p-4 font-mono text-xs space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[#525252]">problems_solved:</span>
            <span className="text-emerald-400 font-semibold">700+</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#525252]">certifications:</span>
            <span className="text-cyan-400 font-semibold">10+ OCI</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#525252]">experience:</span>
            <span className="text-[#a78bfa] font-semibold">1Y+</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#525252]">status:</span>
            <span className="text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              active
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

