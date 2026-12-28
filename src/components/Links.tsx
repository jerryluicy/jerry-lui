const links = [
  { icon: '🐙', text: 'GitHub', url: 'https://github.com/jerryluicy' },
  { icon: '🦊', text: 'GitLab', url: 'https://gitlab.com/jerrylui' },
  { icon: '💼', text: 'LinkedIn', url: 'https://www.linkedin.com/in/jerry-lui' }
]

function Links() {
  return (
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
  )
}

export default Links
