function Header() {
  return (
    <header className="header">
      <nav className="nav container">
        <div className="logo">
          <span className="logo-text">jerry.</span>
          <span className="logo-tagline">Software Engineer</span>
        </div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#hobbies" className="nav-link">Hobbies</a>
          <a href="#opensource" className="nav-link">Open Source</a>
          <a href="#work" className="nav-link">Philosophy</a>
          <a href="#links" className="nav-link">Links</a>
        </div>
      </nav>
    </header>
  )
}

export default Header
