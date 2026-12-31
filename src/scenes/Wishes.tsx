import { useState } from 'react'
import { Star, Check, Stethoscope, HeartPulse, Sparkles } from 'lucide-react'
import { story as s, type Journey } from '../data/story'
import { Next, Flourish } from '../components/Details'
import { Reveal, visit } from '../components/Reveal'
import { burst } from '../components/Sky'
import { chime } from '../audio/player'
import '../styles/wishes.css'

const positions = [
  [8, 23],
  [27, 11],
  [48, 24],
  [66, 12],
  [89, 21],
  [14, 52],
  [33, 41],
  [52, 55],
  [71, 43],
  [93, 58],
  [7, 84],
  [26, 72],
  [46, 89],
  [66, 74],
  [85, 87],
]
function Coat() {
  return (
    <div className="coat" aria-hidden>
      <svg
        viewBox="0 0 210 210"
        fill="#f8fafc"
        stroke="#c4d5e6"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M73 20 L35 39 Q24 44 21 58 L5 167 L34 172 L50 91 L44 193 L166 193 L160 91 L176 172 L205 167 L189 58 Q186 44 175 39 L137 20 Z" />
        <path fill="#5c91ae" d="M77 21 L105 122 L133 21 Q105 34 77 21" />
        <path d="M105 120 L58 64 L74 54 L58 44 L76 15 L105 120 L134 15 L152 44 L136 54 L152 64 L105 120 V193" />
        <path d="M55 136h38v30h-38z M117 136h38v30h-38z" />
        <circle cx="99" cy="137" r="2" />
        <circle cx="99" cy="161" r="2" />
        <path
          fill="none"
          stroke="#18324a"
          strokeWidth="4"
          d="M59 71 Q54 32 78 24 M133 23 Q159 28 147 92"
        />
        <circle cx="147" cy="97" r="10" fill="#174d3c" stroke="#e8c77b" />
      </svg>
      <Stethoscope className="scope" size={47} />
      <HeartPulse className="pulse" color="#a61b29" size={24} />
    </div>
  )
}

export default function Wishes({ go }: Journey) {
  const [found, set] = useState<number[]>(() => JSON.parse(sessionStorage.getItem('stars') || '[]'))
  const [active, select] = useState(-1)
  function tap(i: number) {
    select(i)
    const fresh = !found.includes(i)
    if (fresh) {
      const updated = [...found, i]
      set(updated)
      sessionStorage.setItem('stars', JSON.stringify(updated))
      if (updated.length === 15) {
        burst(0.42)
        chime([523, 659, 784, 1046, 1318])
        return
      }
    }
    chime([[523, 587, 659, 784, 880][i % 5]])
  }
  return (
    <section>
      <div className="stage wishes">
        <h1>My wishes for you</h1>
        <p className="accent">{s.wishLead}</p>
        <div className="constellation">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <polyline
              points={[0, 1, 2, 3, 4, 9, 8, 7, 6, 5, 10, 11, 12, 13, 14]
                .map((i) => positions[i].join(','))
                .join(' ')}
              stroke="#efce8059"
              strokeDasharray="1 2"
              strokeWidth=".38"
              fill="none"
            />
          </svg>
          {positions.map(([x, y], i) => (
            <button
              key={i}
              aria-label={'Wish ' + (i + 1)}
              aria-pressed={found.includes(i)}
              className={'star ' + (active === i ? 'chosen' : '')}
              style={{ left: x + '%', top: y + '%', animationDelay: i * -0.42 + 's' }}
              onClick={() => tap(i)}
            >
              <Star fill="currentColor" strokeWidth={1} size={i % 3 === 0 ? 35 : 29} />
              {found.includes(i) && <Check size={16} strokeWidth={3} />}
            </button>
          ))}
        </div>
        <div className="wishText" aria-live="polite">
          <small>
            {found.length} / 15 wishes discovered {found.length === 15 ? ' · All stars lit!' : ''}
          </small>
          {active >= 0 && (
            <div key={active}>
              <h2>{s.wishes[active][0]}</h2>
              <p>{s.wishes[active][1]}</p>
            </div>
          )}
        </div>
        <Next onClick={() => visit('future')}>{s.tributeTitle.replace(/,$/, '')}</Next>
      </div>
      <article className="stage reading future" id="future" tabIndex={-1}>
        <Flourish />
        {s.medical ? <Coat /> : <Sparkles size={58} color="#e8c77b" />}
        <h2>{s.tributeTitle}</h2>
        <Reveal className="space-y-4">
          {s.tribute.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Reveal>
        <p className="accent">{s.tributeEnd}</p>
        <div className="signature">{s.tributeName}</div>
        <Next onClick={() => go(5)}>One last surprise</Next>
      </article>
    </section>
  )
}
