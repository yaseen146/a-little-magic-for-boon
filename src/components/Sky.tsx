import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

export function burst(y = 0.5) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  void import('canvas-confetti').then(({ default: confetti }) =>
    confetti({
      particleCount: 90,
      startVelocity: 36,
      spread: 110,
      ticks: 140,
      origin: { y },
      colors: ['#fff4cf', '#e9ad42', '#ffdb8a'],
      disableForReducedMotion: true,
    }),
  )
}

export function Sky({ scene }: { scene: number }) {
  const ref = useRef<HTMLCanvasElement>(null),
    reduce = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')!
    const modest = navigator.hardwareConcurrency <= 4 || innerWidth < 640
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      clock = 0,
      next = 0
    const random = Math.random
    const flakes = Array.from({ length: modest ? 105 : 270 }, (_, i) => ({
      x: random(),
      y: random(),
      size: random() ** 3 * 2.3 + 0.4,
      phase: random() * 6,
      gold: i % 6 === 0,
    }))
    const sparks: { x: number; y: number; dx: number; dy: number; life: number }[] = []
    function resize() {
      const ratio = Math.min(modest ? 1.25 : 1.75, devicePixelRatio)
      w = innerWidth
      h = innerHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reduce) draw(0)
    }
    function draw(time: number) {
      if (!reduce) frame = requestAnimationFrame(draw)
      if (time && time - last < (modest ? 32 : 20)) return
      const dt = Math.min(50, time - last) / 1000
      last = time
      clock += dt
      ctx.clearRect(0, 0, w, h)
      ctx.save()
      if (scene === 2) {
        ctx.beginPath()
        ctx.rect(0.13 * w, 0.13 * h, 0.74 * w, 0.65 * h)
        ctx.clip()
      }
      for (const f of flakes) {
        f.y = (f.y + ((f.gold ? -1 : 1) * dt * (10 + f.size * 15)) / h + 1) % 1
        const x = f.x * w + Math.sin(f.phase + clock * 0.65) * 15,
          y = f.y * h
        ctx.globalAlpha = 0.43 + 0.32 * Math.sin(clock * 1.3 + f.phase * 17)
        ctx.fillStyle = f.gold ? '#ffd484' : '#fff'
        ctx.beginPath()
        ctx.arc(x, y, f.size, 0, 7)
        ctx.fill()
        if (f.gold || f.size > 2.2) {
          ctx.globalAlpha *= 0.22
          ctx.beginPath()
          ctx.arc(x, y, f.size * 2.1, 0, 7)
          ctx.fill()
        }
      }
      ctx.restore()
      if (!reduce && (scene === 1 || scene === 5)) {
        if (clock >= next) {
          next = clock + (scene === 5 ? 0.75 : 1.3)
          const x = (random() < 0.5 ? 0.18 : 0.82) * w + (random() - 0.5) * w * 0.18,
            y = (0.14 + random() * 0.34) * h
          for (let i = 0; i < (modest ? 51 : 110); i++) {
            const a = random() * 6.28,
              s = (30 + random() * 145) * (modest ? 0.64 : 1)
            sparks.push({
              x,
              y,
              dx: Math.cos(a) * s,
              dy: Math.sin(a) * s,
              life: 1 + random() * 0.8,
            })
          }
        }
        ctx.strokeStyle = '#ffda8a'
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.life -= dt
          if (s.life <= 0) {
            sparks.splice(i, 1)
            continue
          }
          ctx.globalAlpha = Math.min(1, s.life) * (0.5 + random() * 0.5)
          ctx.beginPath()
          ctx.moveTo(s.x, s.y)
          ctx.lineTo(s.x - s.dx * 0.07, s.y - s.dy * 0.07)
          ctx.stroke()
          s.x += s.dx * dt
          s.y += s.dy * dt
          s.dx *= 1 - dt * 1.3
          s.dy = s.dy * (1 - dt * 1.3) + dt * 45
        }
        ctx.globalAlpha = 1
      }
    }
    function restart() {
      cancelAnimationFrame(frame)
      if (!document.hidden) draw(performance.now())
    }
    resize()
    if (!reduce) restart()
    addEventListener('resize', resize)
    document.addEventListener('visibilitychange', restart)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', restart)
    }
  }, [reduce, scene])
  return (
    <>
      <div className="landscape" />
      <canvas aria-hidden ref={ref} className="sky" />
      <i className="meteor" aria-hidden />
    </>
  )
}
