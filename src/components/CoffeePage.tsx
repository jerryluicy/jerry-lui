import Header from './Header'
import Footer from './Footer'

function CoffeePage() {
  return (
    <div className="app">
      <Header hrefPrefix="./" />
      <main className="main">
        <section className="section">
          <div className="container hero-container">
            <div className="hero-content">
              <h1 className="hero-title">Coffee</h1>
              <p className="hero-bio">
                Picky coffee drinker. Most of the fun is at the bar rather than in the
                cup: dialing a grind, weighing a dose, and chasing a shot that repeats
                itself.
              </p>
            </div>

            <div className="build-list">
              <div className="build-card">
                <img className="build-photo" src="./coffee_bar.jpg" alt="Jerry's coffee bar setup" />
                <h2 className="build-title">The bar · Profitec Ride + DF64</h2>
                <p className="build-caption">
                  A Profitec Ride espresso machine and a DF64 grinder. Single dose in,
                  single dose out, so the grind stays where I set it.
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

export default CoffeePage
