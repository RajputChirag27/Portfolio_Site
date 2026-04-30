'use client'

import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    name: 'Sanatan Dharmya',
    type: 'Freelance',
    description: 'Full Stack MERN application deployed on AWS EC2 with Nginx reverse proxy, SSL via Certbot and S3 for static asset hosting.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS EC2', 'Nginx', 'CI/CD'],
    highlights: ['Zero-downtime deployments', 'Automated backups', 'CloudWatch monitoring'],
  },
  {
    name: 'Xcel Energy Platform',
    type: 'TCS Enterprise',
    description: 'Managing Linux server infrastructure for a large US energy provider, maintaining 99.9% uptime across production systems.',
    tech: ['Linux', 'AWS CloudWatch', 'Bash', 'GitHub Actions', 'Nginx', 'CI/CD'],
    highlights: ['99.9% uptime', '50% faster recovery', 'Security automation'],
  },
  {
    name: 'Gunjan Automobiles',
    type: 'Live Business',
    description: 'Production website for an automobile dealership with dynamic vehicle inventory, contact forms and on-page SEO.',
    tech: ['Next.js', 'JavaScript', 'MongoDB', 'AWS', 'Nginx'],
    highlights: ['Live client domain', 'Dynamic inventory', 'On-page SEO'],
  },
  {
    name: 'Essential Fire Service',
    type: 'Shaligram Infotech',
    description: 'Interactive priority-queue dashboard for fire service job management. Reduced PDF report generation time by 40%.',
    tech: ['Next.js', 'Node.js', 'AWS', 'GitHub Actions', 'CI/CD'],
    highlights: ['40% faster PDF', 'Real-time updates', 'Automated CI/CD'],
  },
  {
    name: 'Humann Health Platform',
    type: 'Shaligram Infotech',
    description: 'Full-stack telehealth platform with real-time video calling via Agora RTC, serving 1,000+ users.',
    tech: ['Next.js', 'PostgreSQL', 'AWS', 'Agora RTC', 'Nginx'],
    highlights: ['1,000+ users', 'Video calling', 'Streaming replication'],
  },
  {
    name: 'HashCoderz',
    type: 'Personal',
    description: 'Community platform for competitive programmers using React.js with user profiles, discussion threads and leaderboard.',
    tech: ['React.js', 'JavaScript', 'HTML/CSS', 'Git'],
    highlights: ['Community platform', 'Leaderboard', 'Public deploy'],
  },
]

function TiltCard({ project }: { project: typeof projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    const glow = glowRef.current
    if (!card || !glow) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`
    glow.style.background = `radial-gradient(250px circle at ${x}px ${y}px, rgba(16,185,129,0.08), transparent 60%)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    if (glowRef.current) glowRef.current.style.background = 'transparent'
  }, [])

  return (
    <div
      ref={cardRef}
      style={{ transition: 'transform 0.15s ease-out', transformStyle: 'preserve-3d', willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group"
    >
      <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] group-hover:border-emerald-400/20 rounded-xl overflow-hidden transition-colors duration-300">
        <div ref={glowRef} className="absolute inset-0 pointer-events-none z-0 rounded-xl" />

        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs text-[#525252] font-mono">{project.name.toLowerCase().replace(/\s+/g, '_')}.tsx</span>
          <span className="ml-auto px-2 py-0.5 bg-[#1a1a1a] rounded text-[10px] text-[#525252] font-mono">{project.type}</span>
        </div>

        <div className="relative z-10 p-5">
          <h3 className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors font-mono mb-2">
            {project.name}
          </h3>

          <p className="text-xs text-[#6b7280] mb-4 leading-relaxed font-mono">
            <span className="text-[#525252]">{'// '}</span>{project.description}
          </p>

          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-[#111] border border-[#1a1a1a] rounded text-[10px] text-[#6b7280] font-mono">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.highlights.map((h) => (
                <span key={h} className="px-2 py-0.5 bg-emerald-400/5 border border-emerald-400/15 rounded text-[10px] text-emerald-400/80 font-mono">
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return
        gsap.fromTo(card, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative z-20 bg-[#050505] py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center gap-2 mb-12">
          <span className="text-emerald-400 font-mono text-sm">$</span>
          <span className="text-xs uppercase tracking-widest text-[#525252] font-mono">ls -la projects/</span>
          <span className="flex-1 h-px bg-[#1a1a1a] ml-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <div key={project.name} ref={(el) => { cardsRef.current[i] = el }}>
              <TiltCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

