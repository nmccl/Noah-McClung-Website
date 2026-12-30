import { ArchivePage } from '@/components/layout/ArchivePage'
import { watch, channel } from '@/content/watch'

export function Watch() {
  return (
    <ArchivePage
      title="Watch"
      description="Video on YouTube: development notes and whatever else ends up in front of a camera."
      items={watch}
      renderItem={(video) => (
        <li key={video.slug}>
          <a href={channel.url} target="_blank" rel="noreferrer" className="row">
            <span className="dim small">{video.number}</span>
            <b>{video.title}</b>
            <span className="dim">{video.date}</span>
          </a>
        </li>
      )}
      emptyMessage="Nothing embedded here yet. The channel has everything."
      externalCta={{ label: 'Watch on YouTube', href: channel.url }}
    />
  )
}
