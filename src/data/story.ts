import sample from './sample'
export type Story = typeof sample
const overrides = import.meta.glob<Story>('./story.local.ts', { eager: true, import: 'default' })
export const story = overrides['./story.local.ts'] ?? sample
export const scenes = ['Surprise', 'Celebration', 'Letter', 'Memories', 'Wishes', 'Finale']
export type Journey = { go: (index: number) => void }
