'use client'

import { useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════
 *  CODE RAIN — Lightweight 2D Canvas (no WebGL/Three.js)
 *  Matrix-style falling code with tech keywords
 *  ~60fps on any hardware
 * ═══════════════════════════════════════════════════════ */

// Characters used in the rain columns
const CODE_CHARS = '01{}[]()<>/\\|;:=+-%#@!?$_&*^~`.,"\'abcdefghijklmnopqrstuvwxyz'
const TECH_WORDS = [
  'React', 'Node', 'AWS', 'Docker', 'Git', 'Linux', 'Nginx', 'CI/CD',
  'MongoDB', 'SQL', 'API', 'HTTP', 'TCP', 'SSH', 'npm', 'tsx', 'jsx',
  'async', 'await', 'const', 'let', 'import', 'export', 'return',
  'function', 'class', 'if', 'else', 'for', 'while', 'try', 'catch',
  'push', 'pull', 'merge', 'deploy', 'build', 'test', 'run',
]

interface Column {
  x: number
  chars: { char: string; y: number; opacity: number; speed: number }[]
  nextSpawn: number
  spawnRate: number
}

export default function HeroWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let width = 0
    let height = 0
    let columns: Column[] = []
    let rafId: number
    let isVisible = true

    // ── Sizing ──
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initColumns()
    }

    // ── Column initialization ──
    const initColumns = () => {
      const colWidth = 28 // slightly wider columns for less density
      const numCols = Math.ceil(width / colWidth)
      columns = []
      for (let i = 0; i < numCols; i++) {
        columns.push({
          x: i * colWidth + colWidth / 2,
          chars: [],
          nextSpawn: Math.random() * 150, // stagger initial spawns more
          spawnRate: 12 + Math.random() * 20, // significantly slower spawn rate (fewer letters)
        })
      }
    }

    const randomChar = () => {
      // Occasionally use a tech word fragment
      if (Math.random() < 0.03) {
        const word = TECH_WORDS[Math.floor(Math.random() * TECH_WORDS.length)]
        return word[Math.floor(Math.random() * word.length)]
      }
      return CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
    }

    // ── Mouse glow ──
    const mouse = { x: -1000, y: -1000 }
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    // ── Visibility ──
    const handleVisibility = () => { isVisible = !document.hidden }
    document.addEventListener('visibilitychange', handleVisibility)

    // ── Animation ──
    let frame = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return
      frame++

      // Clear with dark fade (creates trail effect)
      ctx.fillStyle = 'rgba(5, 5, 5, 0.12)'
      ctx.fillRect(0, 0, width, height)

      // Update and draw columns
      for (const col of columns) {
        // Spawn new characters
        col.nextSpawn--
        if (col.nextSpawn <= 0) {
          col.chars.push({
            char: randomChar(),
            y: -16,
            opacity: 0.6 + Math.random() * 0.4,
            speed: 0.8 + Math.random() * 1.5, // slower falling speed
          })
          col.nextSpawn = col.spawnRate + Math.random() * 4
        }

        // Draw characters
        for (let i = col.chars.length - 1; i >= 0; i--) {
          const c = col.chars[i]
          c.y += c.speed

          // Remove if off screen
          if (c.y > height + 20) {
            col.chars.splice(i, 1)
            continue
          }

          // Fade based on position
          const fadeIn = Math.min(c.y / 50, 1)
          const fadeOut = Math.max(0, 1 - (c.y - height * 0.7) / (height * 0.3))
          const alpha = c.opacity * fadeIn * fadeOut

          // Mouse proximity glow
          const dx = col.x - mouse.x
          const dy = c.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const mouseGlow = Math.max(0, 1 - dist / 150)

          // Head character is brighter
          const isHead = i === col.chars.length - 1

          if (isHead) {
            // Bright white/cyan head
            ctx.fillStyle = `rgba(180, 255, 240, ${alpha * 0.9})`
            ctx.shadowColor = '#00ffcc'
            ctx.shadowBlur = 8
          } else if (mouseGlow > 0) {
            // Glow near mouse — bright cyan
            const r = Math.floor(0 + mouseGlow * 100)
            const g = Math.floor(180 + mouseGlow * 75)
            const b = Math.floor(80 + mouseGlow * 175)
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * (0.5 + mouseGlow * 0.5)})`
            ctx.shadowColor = '#00d4ff'
            ctx.shadowBlur = mouseGlow * 12
          } else {
            // Normal — green-tinted code color
            const green = 140 + Math.floor(alpha * 60)
            ctx.fillStyle = `rgba(30, ${green}, 80, ${alpha * 0.45})`
            ctx.shadowBlur = 0
          }

          ctx.font = `${isHead ? '600' : '400'} 13px "JetBrains Mono", "Fira Code", "Cascadia Code", monospace`
          ctx.textAlign = 'center'
          ctx.fillText(c.char, col.x, c.y)
          ctx.shadowBlur = 0

          // Randomly mutate characters (Matrix flicker effect)
          if (Math.random() < 0.02) {
            c.char = randomChar()
          }
        }
      }

      // Draw tech keywords that float across occasionally
      if (frame % 180 === 0 && columns.length > 0) {
        const word = TECH_WORDS[Math.floor(Math.random() * TECH_WORDS.length)]
        const col = columns[Math.floor(Math.random() * columns.length)]
        // Insert the word's characters into the column's stream
        for (let i = 0; i < word.length; i++) {
          col.chars.push({
            char: word[i],
            y: -16 - i * 14,
            opacity: 0.9,
            speed: 1.5,
          })
        }
      }

      // Subtle vignette overlay
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, height * 0.2,
        width / 2, height / 2, height * 0.8
      )
      gradient.addColorStop(0, 'rgba(5, 5, 5, 0)')
      gradient.addColorStop(1, 'rgba(5, 5, 5, 0.5)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Horizontal scan line (subtle CRT effect)
      const scanY = (frame * 2) % height
      ctx.fillStyle = 'rgba(255, 255, 255, 0.015)'
      ctx.fillRect(0, scanY, width, 1)
    }

    resize()
    animate()

    window.addEventListener('resize', resize, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div className="absolute inset-0 z-0">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ background: '#050505' }}
      />
    </div>
  )
}

