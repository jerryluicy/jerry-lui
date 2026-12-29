import Header from './Header'
import Footer from './Footer'

function HardwarePage() {
  return (
    <div className="app">
      <Header hrefPrefix="./" />
      <main className="main">
        <section className="section">
          <div className="container hero-container">
            <div className="hero-content">
              <h1 className="hero-title">Tech &amp; Hardware</h1>
              <p className="hero-bio">
                The RTX 4080 runs local AI LLMs, and this site is one of the examples they
                generated. Alongside it sit the GTX 1080 and the R9 390 builds.
              </p>
            </div>

            <div className="build-list">
              <div className="build-card">
                <img className="build-photo" src="./rtx4080.jpg" alt="Jerry's RTX 4080 PC build" />
                <h2 className="build-title">RTX 4080</h2>
                <p className="build-caption">
                  This site is one of the things it produced thanks to local AI models.
                </p>
              </div>

              <div className="build-card">
                <img className="build-photo" src="./gtx1080.jpg" alt="Jerry's GTX 1080 PC build" />
                <h2 className="build-title">GTX 1080</h2>
                <p className="build-caption">
                  The GTX 1080 launch felt like a leap, a huge jump over the R9 390, and I
                  lined up late at night to get one. It still earns its place on the desk.
                </p>
              </div>

              <div className="build-card">
                <img className="build-photo" src="./r9390.jpg" alt="Jerry's R9 390 PC build" />
                <h2 className="build-title">R9 390 + i7-4790K</h2>
                <p className="build-caption">
                  An R9 390 paired with an i7-4790K, in a Fractal Design Node 804. A good
                  NAS case, since it holds eight 3.5 inch drives.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default HardwarePage
