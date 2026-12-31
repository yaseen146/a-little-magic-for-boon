let context: AudioContext | undefined, gain: GainNode | undefined
const music = new Audio('/audio/winter.mp3')
music.loop = true
music.preload = 'none'
let enabled = false,
  volume = 0.27
function fade() {
  if (!context || !gain) return
  gain.gain.setTargetAtTime(enabled && !document.hidden ? volume : 0, context.currentTime, 0.25)
}
export function play(on: boolean) {
  enabled = on
  try {
    if (on) {
      if (!context) {
        context = new AudioContext()
        gain = context.createGain()
        gain.gain.value = 0
        context.createMediaElementSource(music).connect(gain).connect(context.destination)
        document.addEventListener('visibilitychange', () => {
          fade()
          if (document.hidden) music.pause()
          else if (enabled) void music.play().catch(() => {})
        })
      }
      void context.resume().catch(() => {})
      void music.play().catch(() => {})
    }
    fade()
  } catch {
    enabled = false
  }
}
export function level(scene: number) {
  volume = scene === 2 ? 0.14 : scene === 5 ? 0.32 : 0.24
  fade()
}
export function chime(notes = [784, 1046, 1318]) {
  if (!context || !gain || !enabled) return
  const ctx = context,
    output = gain
  notes.forEach((hz, i) => {
    const tone = ctx.createOscillator(),
      env = ctx.createGain(),
      t = ctx.currentTime + i * 0.14
    tone.frequency.value = hz
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.18, t + 0.014)
    env.gain.exponentialRampToValueAtTime(0.0001, t + 1.55)
    tone.connect(env).connect(output)
    tone.start(t)
    tone.stop(t + 1.6)
  })
}
