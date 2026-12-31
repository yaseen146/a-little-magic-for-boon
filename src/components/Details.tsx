import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
export function Flourish() {
  return (
    <span className="flourish" aria-hidden>
      <i />✦<i />
    </span>
  )
}
export function Next({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button className="cta inline-flex justify-center items-center gap-3" onClick={onClick}>
      {children}
      <ArrowRight size={18} className="shrink-0" />
    </button>
  )
}
