import { useEffect, useState } from 'react'
import { useReducedMotion, motion } from 'motion/react'
import { story as s, type Journey } from '../data/story'
import { Flourish, Next } from '../components/Details'
import { burst } from '../components/Sky'
import { chime } from '../audio/player'

export function Opening({ start, go }: { start: () => void } & Journey) {
  const [opened, set] = useState(false),
    reduce = useReducedMotion()
  useEffect(() => {
    if (!opened) return
    const id = setTimeout(() => go(1), reduce ? 50 : 1400)
    return () => clearTimeout(id)
  }, [opened, reduce, go])
  const [hello, ...name] = s.intro[0].split(' ')
  return (
    <section className="opening stage">
      <Flourish />
      <h1>
        {hello} <em>{name.join(' ')}</em>
      </h1>
      <p>{s.intro[1]}</p>
      <p className="quip">{s.intro[2]}</p>
      <button
        aria-label="Open the gift"
        className={'gift ' + (opened ? 'opened' : '')}
        disabled={opened}
        onClick={() => {
          start()
          chime()
          set(true)
          burst(0.63)
        }}
      >
        <span className="parcel" aria-hidden>
          <span className="aura" />
          {Array.from({ length: 45 }, (_, i) => (
            <i
              key={i}
              style={{
                left: 50 + Math.cos(i * 7) * (53 + (i % 32)) + '%',
                top: 51 + Math.sin(i * 7) * (33 + (i % 29)) + '%',
                animationDelay: -i * 0.37 + 's',
              }}
            >
              {i % 5 ? '•' : '✦'}
            </i>
          ))}
          <span className="base" />
          <span className="flash" />
          <span className="lid" />
          <span className="bow" />
        </span>
        <span className="tap">
          <b>✧</b> Tap the gift to begin. <b>✧</b>
        </span>
      </button>
    </section>
  )
}
export function Celebration({ go }: Journey) {
  const reduce = useReducedMotion()
  useEffect(() => {
    burst(0.37)
  }, [])
  return (
    <section className="stage reading">
      <div className="year" aria-label={s.year}>
        {Array.from(s.year).map((n, i) => (
          <motion.span
            key={i}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {n}
          </motion.span>
        ))}
      </div>
      <h1>{s.celebration[0]}</h1>
      <p className="accent">{s.celebration[1]}</p>
      <Flourish />
      {s.celebration.slice(2).map((line) => (
        <p key={line}>{line}</p>
      ))}
      <Next onClick={() => go(2)}>There's something I want to tell you...</Next>
    </section>
  )
}
