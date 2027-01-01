import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { LineTitle } from '@/components/lines/LineTitle'
import { work, type WorkItem } from '@/content/work'
import { NavLink } from '@/components/layout/Masthead'
import { useDocumentTitle } from '@/lib/title'

/** Breaks a title into at most two drawn rows so it can be drawn large. */
function titleRows(title: string) {
  const words = title.split(' ')
  return words.length > 1 ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [title]
}

function Gallery({ project }: { project: WorkItem }) {
  const { kind, images } = project.gallery
  if (!images.length) return null

  if (kind === 'icon') {
    const img = images[0]
    return (
      <div className="sec">
        <img src={img.src} alt={img.alt} className="w-[min(260px,50vw)]" />
      </div>
    )
  }

  if (kind === 'phone') {
    return (
      <div className="sec -mx-[var(--g)] snap-x snap-mandatory scroll-px-[var(--g)] overflow-x-auto overscroll-x-contain px-[var(--g)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex w-max gap-[clamp(12px,2vw,28px)] p-0">
          {images.map((img, i) => (
            <li key={img.src} className="w-[clamp(200px,21vw,320px)] flex-none snap-start">
              <img src={img.src} alt={img.alt} className="block w-full" loading={i > 1 ? 'lazy' : undefined} />
              <span className="dim small mt-2 block">
                {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <ul className="sec grid gap-[clamp(28px,4vw,64px)] p-0">
      {images.map((img, i) => (
        <li key={img.src}>
          <img
            src={img.src}
            alt={img.alt}
            className="block w-full border border-black"
            loading={i > 0 ? 'lazy' : undefined}
          />
          <span className="dim small mt-2 block">
            {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** One project. `children` adds sections between the pillars and the next-project link. */
export function ProjectPage({ project, children }: { project: WorkItem; children?: ReactNode }) {
  useDocumentTitle(`${project.title} — Noah McClung`)
  const next = work[(work.indexOf(project) + 1) % work.length]

  return (
    <article className="page">
      <div className="label">
        <span>
          {project.number} — {project.category}
        </span>
        <span className="dim">{project.year}</span>
      </div>
      <LineTitle text={project.title} rows={titleRows(project.title)} />

      <div className="split mt-8">
        <p className="lead max-w-[30ch]">{project.tagline}</p>
        <div className="flex flex-wrap gap-3 md:justify-self-end">
          <a className="btn on" href={project.url} target="_blank" rel="noreferrer">
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
          <Link className="btn" to="/work">
            All work
          </Link>
        </div>
      </div>

      <Gallery project={project} />

      <section className="sec split items-start">
        <h2 className="h2">The product</h2>
        <p className="lead">{project.description}</p>
      </section>

      <section className="sec">
        <h2 className="sr">How it works</h2>
        <ol className="clauses">
          {project.pillars.map((p, i) => (
            <li key={p.title}>
              <span className="dim">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {children}

      <nav aria-label="Next project" className="sec">
        <ul className="rows">
          <li>
            <NavLink
              item={next.href ? { to: next.href, external: true } : { to: `/work/${next.slug}` }}
              className="row"
            >
              <span className="dim small">Next</span>
              <b>{next.title}</b>
              <span className="dim">{next.tagline}</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </article>
  )
}

/** /work/:slug */
export function Project() {
  const { slug } = useParams()
  const project = work.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/work" replace />
  if (project.href) {
    // a static page: load it for real, unless the server sent us here for it (that would loop)
    if (project.href.replace(/\/$/, '') !== window.location.pathname.replace(/\/$/, '')) {
      window.location.replace(project.href)
      return null
    }
    return <Navigate to="/work" replace />
  }
  return <ProjectPage project={project} />
}
