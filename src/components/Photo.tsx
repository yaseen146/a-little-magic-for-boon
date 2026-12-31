import { story } from '../data/story'
const photos = import.meta.glob<string>('../assets/photos/*.webp', {
  eager: true,
  import: 'default',
})
export function Photo({ index, full = false }: { index: number; full?: boolean }) {
  const file = '../assets/photos/' + (index + 1)
  const src = photos[file + '.webp']
  const thumb = photos[file + '-small.webp']
  const alt = story.photos[index][0]
  if (src)
    return (
      <img
        className="snapshot"
        src={full ? src : thumb || src}
        alt={alt}
        loading={full ? 'eager' : 'lazy'}
      />
    )
  return (
    <span
      className="snapshot placeholder"
      style={{
        backgroundImage: 'url(/decorations/' + (index === 4 ? 'window' : 'village') + '.webp)',
        backgroundPosition: ['48% 65%', '0% 50%', '20% 80%', '61% 60%', '0% 86%', '90% 72%'][index],
      }}
    >
      <span>
        Photo placeholder
        <br />
        {alt}
      </span>
    </span>
  )
}
