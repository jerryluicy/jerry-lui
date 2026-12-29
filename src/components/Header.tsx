export type PageName = 'home' | 'hardware' | 'coffee'

// Sub-pages live one directory deep relative to the home page; the home page
// itself links to "#about" etc. without a prefix and shows no Home tab.
const NAV_TABS = [
  { label: 'About', hash: '#about' },
  { label: 'Hobbies', hash: '#hobbies' },
  { label: 'Philosophy', hash: '#work' },
  { label: 'Links', hash: '#links' },
]

function Header({ page }: { page: PageName }) {
  const isHome = page === 'home'
  const prefix = isHome ? '' : './'

  return (
    <header className="header">
      <nav className="nav container">
        <div className="logo">
          <span className="logo-text">JERRY.</span>
          <span className="logo-tagline">Software Engineer</span>
        </div>
        <div className="nav-links">
          {isHome ? null : <a href="./" className="nav-link">Home</a>}
          {NAV_TABS.map(tab => (
            <a key={tab.hash} href={prefix + tab.hash} className="nav-link">{tab.label}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Header
