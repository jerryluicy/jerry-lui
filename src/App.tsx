import PageShell from './components/PageShell'

const heroIntro =
  "I'm an AI-focused software engineer with 6 years of experience, based in " +
  'Toronto/GTA. My work focuses on backend systems, distributed observability, ' +
  'and data-heavy tools. I have worked at Elastic, TD Bank, Acentury, and IBM. ' +
  'I studied Computer Science at the University of Toronto. ' +
  'This site is where I experiment with side projects.'

const links = [
  { icon: '🐙', text: 'GitHub', url: 'https://github.com/jerryluicy' },
  { icon: '🦊', text: 'GitLab', url: 'https://gitlab.com/jerrylui' },
  { icon: '💼', text: 'LinkedIn', url: 'https://www.linkedin.com/in/jerry-lui' },
]

function App() {
  return (
    <PageShell
      page="home"
      title="Jerry Lui"
      intro={heroIntro}
      portrait={
        <div className="hero-portrait">
          <img src="./portrait.jpeg" alt="Portrait of Jerry Lui" />
        </div>
      }
    >
      <section className="section">
        <div id="hobbies" className="container">
          <h2 className="section-title">Hobbies &amp; Interests</h2>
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
      <section id="links" className="links-section">
        <div className="container">
          <h2 className="section-title">Links</h2>
          <div className="links-container">
            {links.map((link, index) => (
              <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="link-card">
                <div className="link-icon">{link.icon}</div>
                <span className="link-text">{link.text}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default App