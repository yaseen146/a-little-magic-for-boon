import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = Array.from(ref.current!.children)
      items.forEach((item, i) =>
        gsap.from(item, {
          opacity: 0,
          y: 13,
          duration: 0.66,
          delay: Math.min(i * 0.09, 0.35),
          scrollTrigger: { trigger: item, start: 'top 96%', once: true },
        }),
      )
    })
    return () => mm.revert()
  }, [])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
export function visit(id: string) {
  const el = document.getElementById(id)
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
