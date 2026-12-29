import type { ReactNode } from 'react'
import Header, { type PageName } from './Header'
import Footer from './Footer'

type PageShellProps = {
  page: PageName
  title: string
  intro?: string
  portrait?: ReactNode
  /** Rendered inside the hero container, below the hero card (sub-page build lists). */
  heroExtra?: ReactNode
  /** Rendered after the hero section, inside main (home-page sections). */
  children?: ReactNode
}

function PageShell({ page, title, intro, portrait, heroExtra, children }: PageShellProps) {
  const isHome = page === 'home'

  return (
    <div className="app">
      <Header page={page} />
      <main className="main">
        <section id={isHome ? 'about' : undefined} className={isHome ? 'hero-section' : 'section'}>
          <div className="container hero-container">
            <div className="hero-content">
              {portrait}
              <h1 className="hero-title">{title}</h1>
              {intro ? <p className="hero-bio">{intro}</p> : null}
            </div>
            {heroExtra}
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default PageShell
