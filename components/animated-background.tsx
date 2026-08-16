'use client'

import { useEffect, useRef } from 'react'

/**
 * Immersive, GPU-friendly animated background:
 * - Aurora gradient wash
 * - Large blurred glowing orbs (CSS animated)
 * - Subtle grid overlay
 * - Lightweight canvas particle field + network lines
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    type P = { x: number; y: number; vx: number; vy: number; r: number }
    let particles: P[] = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(70, Math.floor((width * height) / 22000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    const linkDist = 140

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      }

      // network lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // particles
      for (const p of particles) {
        ctx.fillStyle = 'rgba(125, 211, 252, 0.55)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    if (!reduced) {
      draw()
    } else {
      // draw a single static frame
      draw()
      cancelAnimationFrame(raf)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-background" />

      {/* aurora wash */}
      <div
        className="animate-aurora absolute inset-0 opacity-60"
        style={{
          background:
            'linear-gradient(120deg, oklch(0.16 0.03 265) 0%, oklch(0.2 0.06 260) 25%, oklch(0.18 0.05 220) 50%, oklch(0.2 0.07 290) 75%, oklch(0.16 0.03 265) 100%)',
        }}
      />

      {/* glowing orbs */}
      <div
        className="animate-orb absolute -left-40 top-[-10%] h-[42rem] w-[42rem] rounded-full opacity-40 blur-[120px]"
        style={{ background: 'radial-gradient(circle, oklch(0.78 0.14 195), transparent 70%)' }}
      />
      <div
        className="animate-orb absolute right-[-15%] top-[20%] h-[38rem] w-[38rem] rounded-full opacity-35 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, oklch(0.62 0.19 290), transparent 70%)',
          animationDelay: '-7s',
        }}
      />
      <div
        className="animate-orb absolute bottom-[-15%] left-[25%] h-[40rem] w-[40rem] rounded-full opacity-30 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, oklch(0.65 0.17 255), transparent 70%)',
          animationDelay: '-14s',
        }}
      />

      {/* grid */}
      <div className="grid-overlay absolute inset-0" />

      {/* particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* vignette for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, transparent 40%, oklch(0.12 0.03 265 / 55%) 100%)',
        }}
      />
      
      {/* 20% blur effect overlay over the entire animation */}
      <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]" />
    </div>
  )
}
