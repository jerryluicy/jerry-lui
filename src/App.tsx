import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Links from './components/Links'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })
  }, [])

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Hero />
        <section className="section">
          <div id="hobbies" className="container">
            <h2 className="section-title">Hobbies & Interests</h2>
            <div className="grid-grid-4">
              <a className="card hobby-card hobby-card-link" href="./hardware.html">
                <div className="card-icon">💻</div>
                <h3>Tech &amp; Hardware</h3>
                <p>Keeping up with developer tools, setups, and how systems work under the hood.</p>
                <span className="card-link-hint">read →</span>
              </a>
              <a className="card hobby-card hobby-card-link" href="./coffee.html">
                <div className="card-icon">☕</div>
                <h3>Coffee</h3>
                <p>Picky coffee drinker.</p>
                <span className="card-link-hint">read →</span>
              </a>
              <div className="card hobby-card">
                <div className="card-icon">🏔️</div>
                <h3>Hiking</h3>
                <p>Getting outside and exploring trails.</p>
              </div>
              <div className="card hobby-card">
                <div className="card-icon">🏸</div>
                <h3>Badminton</h3>
                <p>Always down for a good doubles match.</p>
              </div>
              <div className="card hobby-card">
                <div className="card-icon">⌨️</div>
                <h3>Mechanical Keyboards</h3>
                <p>Switches, layouts, and way too much time fine-tuning sound and feel.</p>
              </div>
              <div className="card hobby-card">
                <div className="card-icon">🎵</div>
                <h3>Canto &amp; Mandopop</h3>
                <p>Currently having MC Cheung on repeat.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="work" className="section bg-secondary">
          <div className="container">
            <h2 className="section-title">How I Like to Work</h2>
            <div className="work-style-card">
              <p className="work-text">
                Local AI LLMs are what I am tinkering with now, used to build side projects
                on my own hardware.
                I'm pragmatic and architecture-focused. I care about clear trade-offs, fast feedback loops,
                and building software that solves real business problems cleanly without unnecessary complexity.
              </p>
            </div>
          </div>
        </section>
        <Links />
      </main>
      <Footer />
    </div>
  )
}

export default App
