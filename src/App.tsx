import { lazy, Suspense } from 'react'
import { Footer, Nav } from './components/Chrome'
import { useRoute } from './lib/route'
import Home, { SectionPage } from './pages/Home'
const PagePrint = lazy(() => import('./components/HeroCanvas'))

export default function App() {
  const route = useRoute()
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">Skip to content</a>
      <Suspense fallback={<div className="page-print" aria-hidden="true" />}><PagePrint /></Suspense>
      <Nav route={route} />
      <main id="main" tabIndex={-1} className="outline-none" key={route.page}>
        {route.page === 'home' ? <Home /> : <SectionPage page={route.page} />}
      </main>
      <Footer />
    </>
  )
}
