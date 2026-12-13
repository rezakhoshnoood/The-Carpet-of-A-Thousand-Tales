import { useEffect, useState } from 'react'
import { Credits } from './components/Credits'
import { CursorFollower, ScrollProgress } from './components/Effects'
import { Film } from './components/Film'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MarqueeBand } from './components/Marquee'
import { Motifs } from './components/Motifs'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Story } from './components/Story'
import { I18nProvider } from './i18n'
import BehanceKit from './kit/BehanceKit'
import { SmoothScrollProvider } from './lib/smooth'

const KIT_HASH = '#behance-kit'
let introPlayed = false

type Route = 'site' | 'kit'

function useRoute(): Route {
  const read = (): Route => (window.location.hash === KIT_HASH ? 'kit' : 'site')
  const [route, setRoute] = useState<Route>(read)
  useEffect(() => {
    const onHash = () => setRoute(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

function Site() {
  const [preloading, setPreloading] = useState(!introPlayed)
  const [ready, setReady] = useState(introPlayed)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !ready)
    return () => document.documentElement.classList.remove('is-locked')
  }, [ready])

  return (
    <SmoothScrollProvider paused={!ready}>
      {preloading && (
        <Preloader
          onReveal={() => {
            introPlayed = true
            setReady(true)
          }}
          onDone={() => setPreloading(false)}
        />
      )}
      <ScrollProgress />
      <CursorFollower />
      <div className="grain" aria-hidden />
      <Navbar ready={ready} />
      <main className="relative overflow-x-clip">
        <Hero ready={ready} />
        <MarqueeBand />
        <Story />
        <Motifs />
        <Film />
        <Credits />
      </main>
      <Footer />
    </SmoothScrollProvider>
  )
}

export default function App() {
  const route = useRoute()
  return <I18nProvider>{route === 'kit' ? <BehanceKit /> : <Site />}</I18nProvider>
}
