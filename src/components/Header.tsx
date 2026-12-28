function Header({ hrefPrefix = '' }: { hrefPrefix?: string }) {
  const url = (hash: string) => hrefPrefix + hash

  return (
    <header className="header">
      <nav className="nav container">
        <div className="logo">
          <span className="logo-text">JERRY.</span>
          <span className="logo-tagline">Software Engineer</span>
        </div>
        <div className="nav-links">
          {hrefPrefix ? <a href={hrefPrefix} className="nav-link">Home</a> : null}
          <a href={url('#about')} className="nav-link">About</a>
          <a href={url('#hobbies')} className="nav-link">Hobbies</a>
          <a href={url('#work')} className="nav-link">Philosophy</a>
          <a href={url('#links')} className="nav-link">Links</a>
        </div>
      </nav>
    </header>
  )
}

export default Header
