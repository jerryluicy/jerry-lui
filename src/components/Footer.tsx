const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-text">Built with React • Deployed on Vite</p>
        <p className="footer-copyright">© {currentYear} Jerry Lui. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
