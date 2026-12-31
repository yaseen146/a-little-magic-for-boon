import { useState, useRef } from 'react'
import {
  Clapperboard,
  Gamepad2,
  Laugh,
  MessagesSquare,
  Sun,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { story as s, type Journey } from '../data/story'
import { Flourish, Next } from '../components/Details'
import { Reveal, visit } from '../components/Reveal'
import { Viewer } from '../components/Viewer'
import { Photo } from '../components/Photo'
import '../styles/gallery.css'

export default function Memories({ go }: Journey) {
  const [current, set] = useState(0),
    [viewed, view] = useState(0),
    [open, show] = useState(false)
  const strip = useRef<HTMLDivElement>(null)
  function move(to: number) {
    const row = strip.current!
    const item = row.children[to] as HTMLElement
    row.scrollTo({
      left: item.offsetLeft + (item.offsetWidth - row.clientWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <section>
      <div className="stage album">
        <Flourish />
        <h1>Our beautiful memories</h1>
        <div className="rail">
          <div className="lights" aria-hidden>
            {Array.from({ length: 34 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div
            className="strip"
            ref={strip}
            onScroll={(e) => {
              const el = e.currentTarget
              const step = el.children[1].getBoundingClientRect().width
              const second = el.children[1] as HTMLElement
              const first = el.children[0] as HTMLElement
              set(
                Math.min(
                  5,
                  Math.max(
                    0,
                    Math.round(el.scrollLeft / (second.offsetLeft - first.offsetLeft || step)),
                  ),
                ),
              )
            }}
          >
            {s.photos.map(([alt, caption], i) => (
              <div key={alt} className="print">
                <button
                  onClick={() => {
                    view(i)
                    show(true)
                    move(i)
                  }}
                  aria-label={'Enlarge ' + alt}
                >
                  <Photo index={i} />
                  <span>{caption}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <button
            className="glass"
            aria-label="Previous photo"
            onClick={() => move((current + 5) % 6)}
          >
            <ChevronLeft />
          </button>
          <span className="tabular-nums">{current + 1} / 6</span>
          <button className="glass" aria-label="Next photo" onClick={() => move((current + 1) % 6)}>
            <ChevronRight />
          </button>
        </div>
        <Next onClick={() => visit('moments')}>The little things</Next>
      </div>
      <div className="stage reading" id="moments" tabIndex={-1}>
        <h2>{s.moments[0]}</h2>
        <Reveal className="moments">
          {[Clapperboard, Gamepad2, Laugh, MessagesSquare, Sun].map((Icon, i) => (
            <div key={i}>
              <Icon size={35} strokeWidth={1.4} style={{ animationDelay: i * -0.65 + 's' }} />
              {s.activities[i]}
            </div>
          ))}
        </Reveal>
        <p>{s.moments[1]}</p>
        <p>{s.moments[2]}</p>
        <p className="accent">{s.moments[3]}</p>
        <Next onClick={() => go(4)}>Discover my wishes</Next>
      </div>
      {open && (
        <Viewer
          label="Photo viewer"
          index={viewed}
          total={6}
          select={(i) => {
            view(i)
            move(i)
          }}
          close={() => show(false)}
        >
          <Photo index={viewed} full />
          <p className="accent">{s.photos[viewed][1]}</p>
        </Viewer>
      )}
    </section>
  )
}
