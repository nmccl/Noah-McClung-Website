import { LineTitle } from '@/components/lines/LineTitle'
import { useDocumentTitle } from '@/lib/title'

export function NotFound() {
  useDocumentTitle('Not found — Noah McClung')
  return (
    <div className="page">
      <div className="label">
        <span>Error</span>
        <span className="dim">Page not found</span>
      </div>
      <LineTitle text="404" />
      <p className="lead mt-8 max-w-[34ch]">Nothing is drawn here yet.</p>
      <a className="btn on mt-8" href="/">
        Back home
      </a>
    </div>
  )
}
