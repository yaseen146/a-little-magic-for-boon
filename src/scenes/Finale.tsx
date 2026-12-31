import { useState, useRef, useEffect } from 'react'
import { Heart, RotateCcw, Images, Mail, Stars, ChevronDown } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { story as s, type Journey } from '../data/story'
import { Flourish } from '../components/Details'
import { Viewer } from '../components/Viewer'
import { Photo } from '../components/Photo'
import { burst } from '../components/Sky'
import { chime } from '../audio/player'
import '../styles/finale.css'
export default function Finale({ go }: Journey) {
  const [note, select] = useState(0),
    [open, show] = useState(false)
  const ref = useRef<HTMLDivElement>(null),
    reduce = useReducedMotion()
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          burst(0.45)
          chime([392, 523, 659, 784, 1046])
          obs.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(ref.current!)
    return () => obs.disconnect()
  }, [])
  return (
    <section className="finale">
      <div className="stage reading">
        <div className="floating" aria-hidden>
          {[0, 2, 5].map((i) => (
            <div key={i}>
              <Photo index={i} />
            </div>
          ))}
        </div>
        <Flourish />
        <h1>{s.finalTitle}</h1>
        <p className="accent">{s.tagline}</p>
        <button className="glass" onClick={() => show(true)}>
          <Heart size={16} />
          Open whenever you feel sad.
        </button>
        <button
          className="continueStory"
          onClick={() => {
            document
              .querySelector('.lines')
              ?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
          }}
        >
          Keep reading
          <ChevronDown size={18} />
        </button>
      </div>
      <div className="lines stage">
        {s.finalLines.map((line, i) => (
          <Line key={line} line={line} big={i === 5} reduce={!!reduce} />
        ))}
      </div>
      <div className="stage reading ending" ref={ref}>
        <Stars size={48} color="#e8c77b" strokeWidth={1.1} />
        <h2>{s.closing[0]}</h2>
        <p className="accent">{s.closing[1]}</p>
        <div className="signature">{s.closing[2]}</div>
        <Flourish />
        <button className="cta flex items-center gap-2" onClick={() => go(0)}>
          <RotateCcw size={18} />
          Replay the magic
        </button>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="glass" onClick={() => go(3)}>
            <Images size={17} />
            Revisit our memories
          </button>
          <button className="glass" onClick={() => go(2)}>
            <Mail size={17} />
            Read my letter again
          </button>
          <button className="glass" onClick={() => show(true)}>
            <Heart size={17} />
            Open whenever you feel sad.
          </button>
        </div>
      </div>
      {open && (
        <Viewer
          label="Comforting messages"
          index={note}
          total={s.comfort.length}
          select={select}
          close={() => {
            show(false)
            select((note + 1) % s.comfort.length)
          }}
        >
          <Heart color="#e8c77b" size={40} strokeWidth={1.1} />
          <h2 className="max-w-2xl">{s.comfort[note]}</h2>
          <Flourish />
        </Viewer>
      )}
    </section>
  )
}
function Line({ line, big, reduce }: { line: string; big: boolean; reduce: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (reduce) return
    const el = ref.current!
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visibleLine')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduce])
  return (
    <p ref={ref} className={(big ? 'signature ' : '') + (reduce ? '' : 'line')}>
      {line}
    </p>
  )
}
