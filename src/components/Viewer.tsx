import { useEffect, useRef, type ReactNode } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
export function Viewer({
  children,
  label,
  index,
  total,
  select,
  close,
}: {
  children: ReactNode
  label: string
  index: number
  total: number
  select: (i: number) => void
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null),
    start = useRef(0)
  const step = (delta: number) => select((index + delta + total) % total)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={close}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current
        if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
    >
      <button className="glass close" onClick={close} aria-label="Close">
        <X size={20} />
      </button>
      <div className="viewerContent" aria-live="polite" key={index}>
        {children}
      </div>
      <div className="flex items-center gap-5">
        <button aria-label="Previous" className="glass" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / {total}
        </span>
        <button aria-label="Next" className="glass" onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  )
}
