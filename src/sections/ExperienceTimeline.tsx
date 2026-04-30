'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    company: 'Tata Consultancy Services',
    role: 'Systems Engineer — Full Stack & Cloud',
    period: 'Mar 2025 – Present',
    location: 'Noida, India',
    description: [
      'Supporting Xcel Energy (US energy provider) — developing full-stack web features using Angular, Node.js and React.js',
      'Configured and managed Linux servers (Ubuntu/RedHat) ensuring 99.9% uptime for enterprise energy applications',
      'Implemented CI/CD pipelines via GitHub Actions, reducing deployment time by 35%',
      'Deployed MERN stack on AWS (EC2, S3, RDS, IAM, CloudWatch) with Nginx reverse proxy and SSL',
      'Automated backup and disaster recovery procedures, reducing recovery time by 50%',
      'Mentor at Tata Bharat YUVAi Hackathon, India AI Impact Summit 2026',
    ],
    skills: ['Angular', 'React.js', 'Node.js', 'AWS', 'CI/CD', 'Linux', 'Nginx'],
    badge: 'ACTIVE',
  },
  {
    company: 'Shaligram Infotech',
    role: 'Junior Software Developer — Web & Cloud',
    period: 'Aug 2024 – Mar 2025',
    location: 'Ahmedabad, India',
    description: [
      'Developed full-stack web apps (Next.js, Node.js, MongoDB, PostgreSQL) serving live production traffic',
      'Built interactive dashboards with dynamic priority queues, cutting PDF generation time by 40%',
      'Configured AWS (EC2, S3, RDS) with Nginx reverse proxy and Certbot SSL',
      'Integrated real-time video calling via Agora RTC in a health platform serving 1,000+ users',
      'Managed PostgreSQL with streaming replication for high availability',
    ],
    skills: ['Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Agora RTC'],
  },
  {
    company: 'Govt. Engineering College, Dahod',
    role: 'B.E. Computer Engineering',
    period: 'Oct 2020 – Jun 2024',
    location: 'Gujarat, India',
    description: ['Completed Bachelor of Engineering in Computer Engineering with focus on software development and cloud technologies.'],
    skills: ['Computer Science', 'Software Engineering'],
    isEducation: true,
  },
]

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-20 bg-[#050505] py-24 md:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="text-emerald-400 font-mono text-sm">$</span>
          <span className="text-xs uppercase tracking-widest text-[#525252] font-mono">
            git log --oneline career.md
          </span>
          <span className="flex-1 h-px bg-[#1a1a1a] ml-4" />
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className="relative"
            >
              {/* Terminal card */}
              <div className="bg-[#0a0a0a] border border-[#1a1a1a] hover:border-emerald-400/20 rounded-xl overflow-hidden transition-all duration-300 group">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-xs text-[#525252] font-mono">
                    {exp.isEducation ? 'education' : 'experience'}_{i}.log
                  </span>
                  {exp.badge && (
                    <span className="ml-auto px-2 py-0.5 bg-emerald-400/10 border border-emerald-400/30 rounded text-[10px] text-emerald-400 font-mono font-semibold">
                      {exp.badge}
                    </span>
                  )}
                </div>

                <div className="p-5 md:p-6 font-mono">
                  {/* Company & Role */}
                  <div className="mb-4">
                    <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-[#6b7280] mt-0.5">{exp.role}</p>
                    <div className="flex items-center gap-3 text-xs text-[#525252] mt-2">
                      <span>{exp.period}</span>
                      <span className="w-1 h-1 rounded-full bg-[#525252]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Description as terminal output */}
                  <div className="space-y-1.5 mb-5">
                    {exp.description.map((item, j) => (
                      <div key={j} className="flex items-start gap-2 text-xs text-[#9ca3af]">
                        <span className="text-emerald-400/60 shrink-0 mt-0.5">→</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Skills as tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-[#111] border border-[#1a1a1a] rounded-md text-[10px] text-[#6b7280]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

