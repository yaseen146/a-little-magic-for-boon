import { useEffect, useState } from 'react'
import { Snowflake, Feather } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { story as s, type Journey } from '../data/story'
import { Flourish, Next } from '../components/Details'
import { Reveal } from '../components/Reveal'
import { chime } from '../audio/player'
import '../styles/letter.css'

export default function Letter({ go }: Journey) {
  const [state, set] = useState('sealed')
  const reduce = useReducedMotion()
  useEffect(() => {
    if (state !== 'unfolding') return
    const timer = setTimeout(
      () => {
        set('reading')
        window.scrollTo(0, 0)
      },
      reduce ? 0 : 750,
    )
    return () => clearTimeout(timer)
  }, [state, reduce])
  if (state !== 'reading')
    return (
      <section className="stage reading sealed">
        <Flourish />
        <h1>{s.letterTitle}</h1>
        <p className="accent">{s.letterLead}</p>
        <button
          aria-label="Open the letter"
          className={'envelope ' + state}
          onClick={() => {
            set('unfolding')
            chime([659, 988])
          }}
        >
          <span className="flap" />
          <span className="wax">
            <Snowflake size={32} strokeWidth={1.1} />
          </span>
        </button>
        <span className="tap">Tap the seal to open</span>
      </section>
    )
  return (
    <section className="letter stage">
      <article className="paper" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
        <Feather size={26} className="mx-auto mb-5" />
        <h1>{s.letter[0]}</h1>
        <Reveal>
          {s.letter.slice(1).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Reveal>
      </article>
      <article className="promise">
        <Flourish />
        <h2>{s.promiseTitle}</h2>
        <Reveal>
          {s.promises.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Reveal>
        <hr />
        <p>{s.promiseEnd[0]}</p>
        <p className="accent">{s.promiseEnd[1]}</p>
      </article>
      <Next onClick={() => go(3)}>Explore our memories</Next>
    </section>
  )
}
