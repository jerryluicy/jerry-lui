function Hero() {
  return (
    <section id="about" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-portrait">
            <img src="./portrait.jpeg" alt="Portrait of Jerry Lui" />
          </div>
          <h1 className="hero-title">Jerry Lui</h1>
          <p className="hero-bio">
            I'm an AI-focused software engineer with 6 years of experience, based in
            Toronto/GTA. My work focuses on backend systems, distributed observability,
            and data-heavy tools. I have worked at Elastic, TD Bank, Acentury, and IBM.
            I studied Computer Science at the University of Toronto.
            This site is where I experiment with side projects.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
