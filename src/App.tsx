import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { NavProvider } from '@/lib/nav-context'
import { Masthead } from '@/components/layout/Masthead'
import { IndexOverlay } from '@/components/layout/IndexOverlay'
import { PageTransition } from '@/components/layout/PageTransition'
import { Footer } from '@/components/layout/Footer'
import { Work } from '@/pages/Work'
import { Project } from '@/pages/work/Project'
import { Writing } from '@/pages/Writing'
import { WritingArticle } from '@/pages/writing/Article'
import { Visuals } from '@/pages/Visuals'
import { Watch } from '@/pages/Watch'
import { About } from '@/pages/About'
import { NotFound } from '@/pages/NotFound'
import { CoffeeSuiteReleases } from '@/pages/apps/coffee-suite/Releases'
import { CoffeeSuitePrivacy } from '@/pages/apps/coffee-suite/Privacy'
import { CoffeeSuiteTerms } from '@/pages/apps/coffee-suite/Terms'
import { DynamicStatsPrivacy } from '@/pages/apps/dynamic-stats/Privacy'
import { DynamicStatsTerms } from '@/pages/apps/dynamic-stats/Terms'
import { DynamicStatsUpdates } from '@/pages/apps/dynamic-stats/Updates'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

/*
 * The home page (public/noah-home.html), the Coffee Suite page
 * (public/apps/coffee-suite/index.html) and the Dynamic Stats page
 * (public/work/dynamic-stats/index.html) are static. Every other route is
 * rendered here; vite.config.ts writes a copy of this app's index.html into
 * each route's folder at build time so those URLs load it directly.
 * Keep ROUTES in vite.config.ts in step with this list.
 */
export default function App() {
  return (
    <NavProvider>
      <ScrollToTop />
      <Masthead />
      <IndexOverlay />
      <main>
        <PageTransition>
          <Routes>
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:slug" element={<WritingArticle />} />
            <Route path="/visuals" element={<Visuals />} />
            <Route path="/watch" element={<Watch />} />
            <Route path="/about" element={<About />} />
            <Route path="/apps/coffee-suite/releases" element={<CoffeeSuiteReleases />} />
            <Route path="/apps/coffee-suite/privacy" element={<CoffeeSuitePrivacy />} />
            <Route path="/apps/coffee-suite/terms" element={<CoffeeSuiteTerms />} />
            <Route path="/work/dynamic-stats/updates" element={<DynamicStatsUpdates />} />
            <Route path="/work/dynamic-stats/privacy" element={<DynamicStatsPrivacy />} />
            <Route path="/work/dynamic-stats/terms" element={<DynamicStatsTerms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
    </NavProvider>
  )
}
