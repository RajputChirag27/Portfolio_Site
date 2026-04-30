'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navItems = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'contact', href: '#contact' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace('#', ''))
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      })
    })
  }, [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#1a1a1a]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="text-emerald-400 font-mono font-bold text-lg tracking-tight hover:text-emerald-300 transition-colors"
        >
          {'>'} cs_
        </a>

        <div className="hidden md:flex items-center gap-1 bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#1a1a1a] rounded-lg px-2 py-1.5 font-mono">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeSection === item.href.replace('#', '')
                  ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                  : 'text-[#6b7280] hover:text-[#a3a3a3]'
              }`}
            >
              /{item.label}
            </button>
          ))}
        </div>

        <a
          href="mailto:csronly4@gmail.com"
          className="hidden md:inline-flex px-4 py-2 bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 rounded-lg text-xs font-mono font-medium hover:bg-emerald-400 hover:text-[#050505] transition-all duration-200"
        >
          hire --now
        </a>
      </div>
    </nav>
  )
}

