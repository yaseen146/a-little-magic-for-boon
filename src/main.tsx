import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useState, useEffect, useCallback, useRef } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'motion/react'
import { ChevronLeft, Music2, VolumeX, Snowflake, AudioLines } from 'lucide-react'
import { story, scenes } from './data/story'
import { Sky } from './components/Sky'
import { Opening, Celebration } from './scenes/Opening'
import { play, level } from './audio/player'
import './styles/main.css'
const chapters = [
  Opening,
  Celebration,
  lazy(() => import('./scenes/Letter')),
  lazy(() => import('./scenes/Memories')),
  lazy(() => import('./scenes/Wishes')),
  lazy(() => import('./scenes/Finale')),
]
document.title = story.title
const fromHash = () =>
  Math.max(
    0,
    scenes.findIndex((name) => location.hash === '#' + name.toLowerCase()),
  )
function App() {
  const [scene, set] = useState(fromHash),
    [sound, setSound] = useState(false)
  const reduce = useReducedMotion(),
    root = useRef<HTMLElement>(null)
  const go = useCallback((n: number) => {
    if (!n) sessionStorage.removeItem('stars')
    history.pushState(null, '', '#' + scenes[n].toLowerCase())
    set(n)
  }, [])
  function change(on: boolean) {
    localStorage.setItem('muted', String(!on))
    play(on)
    setSound(on)
  }
  useEffect(() => {
    const sync = () => set(fromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    root.current?.focus({ preventScroll: true })
    level(scene)
  }, [scene])
  const Scene = chapters[scene]
  return (
    <MotionConfig reducedMotion="user">
      <div className={'world scene' + scene}>
        <Sky scene={scene} />
        <header className="flex justify-between items-center">
          {scene === 0 ? (
            <div className="brand flex items-center gap-3">
              <Snowflake strokeWidth={1.2} size={29} />
              {story.brand}
            </div>
          ) : (
            <button className="glass" onClick={() => go(scene - 1)}>
              <ChevronLeft size={17} />
              Back
            </button>
          )}
          <button
            className="glass"
            aria-label={sound ? 'Mute music' : 'Play music'}
            aria-pressed={sound}
            onClick={() => change(!sound)}
          >
            {sound ? (
              <AudioLines size={18} />
            ) : scene === 0 ? (
              <Music2 size={17} />
            ) : (
              <VolumeX size={17} />
            )}{' '}
            Sound {sound ? 'on' : 'off'}
          </button>
        </header>
        <main ref={root} tabIndex={-1} aria-label={scenes[scene]}>
          <Suspense fallback={<div className="stage">✦</div>}>
            <motion.div
              key={scene}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <Scene
                go={go}
                start={() => {
                  if (localStorage.getItem('muted') !== 'true') change(true)
                }}
              />
            </motion.div>
          </Suspense>
        </main>
        <div className="progress" role="img" aria-label={'Scene ' + (scene + 1) + ' of 6'}>
          {scenes.map((name, i) => (
            <i className={i === scene ? 'active' : ''} key={name} />
          ))}
        </div>
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
