import { ArchivePage } from '@/components/layout/ArchivePage'
import { visuals } from '@/content/visuals'

export function Visuals() {
  return (
    <ArchivePage
      title="Visuals"
      description="Photography and image experiments, outside of code."
      items={visuals}
      renderItem={(visual) => (
        <li key={visual.slug}>
          <figure className="py-6">
            <img src={visual.src} alt={visual.caption} loading="lazy" className="block w-full" />
            <figcaption className="dim small mt-2">
              {visual.number} — {visual.caption}
            </figcaption>
          </figure>
        </li>
      )}
      emptyMessage="First entry pending."
    />
  )
}
