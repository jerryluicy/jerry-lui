import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Hobbies from './components/Hobbies'
import WorkStyle from './components/WorkStyle'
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
                <div className="card-icon">💻</div>
                <h3>Tech & Hardware</h3>
                <p>Keeping up with developer tools, setups, and how systems work under the hood.</p>
              </div>
              <div className="card hobby-card">
                <div className="card-icon">⌨️</div>
                <h3>Mechanical Keyboards</h3>
                <p>Switches, layouts, and way too much time fine-tuning sound and feel.</p>
              </div>
              <div className="card hobby-card">
                <div className="card-icon">🎵</div>
                <h3>Cantopop</h3>
                <p>Always on repeat.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="work" className="section bg-secondary">
          <div className="container">
            <h2 className="section-title">How I Like to Work</h2>
            <div className="work-style-card">
              <p className="work-text">
                I'm pragmatic and architecture-focused. I care about clear trade-offs, fast feedback loops,
                and building software that solves real business problems cleanly without unnecessary complexity.
                Right now, I'm also tinkering with local AI models to help build side projects.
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
