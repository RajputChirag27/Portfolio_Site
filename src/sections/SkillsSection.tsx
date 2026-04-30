'use client'

import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SkillsGlobe = lazy(() => import('./SkillsGlobe'))

gsap.registerPlugin(ScrollTrigger)

const skills = {
  Frontend: [
    { name: 'React.js', level: 95 },
    { name: 'Next.js', level: 90 },
    { name: 'Angular', level: 85 },
    { name: 'JavaScript', level: 95 },
    { name: 'HTML/CSS', level: 90 },
  ],
  Backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Express.js', level: 88 },
    { name: 'REST APIs', level: 92 },
    { name: 'MongoDB', level: 85 },
    { name: 'PostgreSQL', level: 82 },
  ],
  'Cloud/DevOps': [
    { name: 'AWS EC2/S3/RDS', level: 88 },
    { name: 'Oracle OCI', level: 90 },
    { name: 'Nginx', level: 85 },
    { name: 'CI/CD', level: 87 },
    { name: 'GitHub Actions', level: 85 },
  ],
  Tools: [
    { name: 'Git', level: 92 },
    { name: 'Linux', level: 88 },
    { name: 'Bash', level: 80 },
    { name: 'VS Code', level: 95 },
    { name: 'Postman', level: 90 },
  ],
  Languages: [
    { name: 'JavaScript', level: 95 },
    { name: 'Python', level: 75 },
    { name: 'Java', level: 70 },
    { name: 'SQL', level: 85 },
    { name: 'C', level: 65 },
  ],
}

const certifications = [
  { name: 'Oracle OCI 2025 AI Foundations Associate', date: 'Aug 2025', org: 'Oracle' },
  { name: 'OCI 2025 App Integration Professional', date: 'Sep 2025', org: 'Oracle' },
  { name: 'Oracle OCI 2025 Generative AI Professional', date: 'Sep 2025', org: 'Oracle' },
  { name: 'Oracle OCI 2025 Architect Associate', date: 'Oct 2025', org: 'Oracle' },
  { name: 'Oracle OCI 2025 DevOps Professional', date: 'Oct 2025', org: 'Oracle' },
  { name: 'Oracle OCI 2025 Data Science Professional', date: 'Oct 2025', org: 'Oracle' },
  { name: 'Microsoft Azure Fundamentals (AZ-900)', date: 'Mar 2026', org: 'Microsoft' },
  { name: 'Google Cloud Facilitator Program', date: 'Jun 2022', org: 'Google' },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const barsRef = useRef<(HTMLDivElement | null)[]>([])
  const certsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeCategory, setActiveCategory] = useState<keyof typeof skills>('Frontend')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Animate skill bars
      barsRef.current.forEach((bar) => {
        if (!bar) return
        const width = bar.dataset.width
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${width}%`,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Animate certifications
      certsRef.current.forEach((cert, i) => {
        if (!cert) return
        gsap.fromTo(
          cert,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cert,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [activeCategory])

  let barIndex = 0

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative z-20 bg-[#050505] py-24 md:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-emerald-400 font-mono text-sm">$</span>
          <span className="text-xs uppercase tracking-widest text-[#525252] font-mono">
            cat skills.yml
          </span>
          <span className="flex-1 h-px bg-[#1a1a1a] ml-4" />
        </div>

        {/* 3D Skills Globe */}
        <Suspense fallback={
          <div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
            <div className="flex items-center gap-3 font-mono text-sm text-[#525252]">
              <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
              loading skills...
            </div>
          </div>
        }>
          <SkillsGlobe />
        </Suspense>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Skills */}
          <div className="lg:w-1/2">
            {/* Category tabs — terminal style */}
            <div className="flex flex-wrap gap-2 mb-8 font-mono">
              {Object.keys(skills).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as keyof typeof skills)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                      : 'bg-[#0a0a0a] border border-[#1a1a1a] text-[#6b7280] hover:border-[#525252] hover:text-[#a3a3a3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-5">
              {skills[activeCategory].map((skill) => {
                const currentIndex = barIndex++
                return (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2 font-mono">
                      <span className="text-sm text-[#d1d5db]">{skill.name}</span>
                      <span className="text-xs text-emerald-400/70">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-[#111] rounded-full overflow-hidden">
                      <div
                        ref={(el) => { barsRef.current[currentIndex] = el }}
                        data-width={skill.level}
                        className="h-full rounded-full"
                        style={{
                          width: '0%',
                          background: 'linear-gradient(90deg, #10b981, #06b6d4)',
                          boxShadow: '0 0 8px rgba(16, 185, 129, 0.3)',
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Competitive Programming — terminal box */}
            <div className="mt-12 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs text-[#525252] font-mono">competitive_stats.sh</span>
              </div>
              <div className="p-5 font-mono text-sm space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-[#525252]">problems_solved</span>
                  <span className="text-[#525252]">=</span>
                  <span className="text-emerald-400 font-bold text-lg">700+</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#525252]">leetcode_rating</span>
                  <span className="text-[#525252]">=</span>
                  <span className="text-cyan-400 font-bold text-lg">1514</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#525252]">global_rank</span>
                  <span className="text-[#525252]">=</span>
                  <span className="text-[#a78bfa] font-bold text-lg">Top 39%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#525252]">profile_views</span>
                  <span className="text-[#525252]">=</span>
                  <span className="text-[#f59e0b] font-bold text-lg">90K+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:w-1/2">
            <h3 className="text-xs uppercase tracking-widest text-[#525252] font-mono mb-6">
              <span className="text-emerald-400/60">//</span> Certifications
            </h3>
            <div className="space-y-2">
              {certifications.map((cert, i) => (
                <div
                  key={cert.name}
                  ref={(el) => { certsRef.current[i] = el }}
                  className="flex items-center gap-3 p-3 bg-[#0a0a0a] border border-[#1a1a1a] hover:border-emerald-400/20 rounded-lg transition-all group font-mono"
                >
                  <span className="text-emerald-400 text-xs shrink-0">✓</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#d1d5db] truncate">{cert.name}</div>
                    <div className="text-[10px] text-[#525252]">{cert.org}</div>
                  </div>
                  <div className="text-[10px] text-[#525252] shrink-0">{cert.date}</div>
                </div>
              ))}
            </div>

            {/* Achievements — terminal style */}
            <div className="mt-8 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border-b border-[#1a1a1a]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs text-[#525252] font-mono">achievements.log</span>
              </div>
              <div className="p-5 font-mono text-xs space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-[#f59e0b] shrink-0">★</span>
                  <div>
                    <div className="text-[#d1d5db]">TCS Gems Award — Best Employee</div>
                    <div className="text-[#525252]">Jan 2026</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 shrink-0">★</span>
                  <div>
                    <div className="text-[#d1d5db]">Mentor, Tata Bharat YUVAi Hackathon</div>
                    <div className="text-[#525252]">India AI Impact Summit 2026</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400 shrink-0">★</span>
                  <div>
                    <div className="text-[#d1d5db]">Ranked 856th — LeetCode Weekly Contest 412</div>
                    <div className="text-[#525252]">Global Competition</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#a78bfa] shrink-0">★</span>
                  <div>
                    <div className="text-[#d1d5db]">CodeChef Rank 24 Globally — April Long Two 2022</div>
                    <div className="text-[#525252]">Div 4 Competition</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

