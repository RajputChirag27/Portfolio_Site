'use client'

import dynamic from 'next/dynamic'

// Dynamic imports with ssr:false must be in a client component
const Navigation = dynamic(() => import('@/sections/Navigation'), { ssr: false })
const HeroSection = dynamic(() => import('@/sections/HeroSection'), { ssr: false })
const ResumeExpertise = dynamic(() => import('@/sections/ResumeExpertise'), { ssr: false })
const SkillsSection = dynamic(() => import('@/sections/SkillsSection'), { ssr: false })
const ExperienceTimeline = dynamic(() => import('@/sections/ExperienceTimeline'), { ssr: false })
const Projects = dynamic(() => import('@/sections/Projects'), { ssr: false })
const ContactSection = dynamic(() => import('@/sections/ContactSection'), { ssr: false })
const Footer = dynamic(() => import('@/sections/Footer'), { ssr: false })
const ScrollProgress = dynamic(() => import('@/components/ScrollProgress'), { ssr: false })
const SmoothCursor = dynamic(() => import('@/components/SmoothCursor'), { ssr: false })

export default function HomePage() {
  return (
    <div className="relative bg-[#050505] min-h-screen">
      <ScrollProgress />
      <SmoothCursor />
      <Navigation />
      <HeroSection />
      <div className="relative" style={{ zIndex: 20 }}>
        <ResumeExpertise />
        <SkillsSection />
        <ExperienceTimeline />
        <Projects />
        <ContactSection />
        <Footer />
      </div>
    </div>
  )
}
