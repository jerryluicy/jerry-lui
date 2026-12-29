import PageShell from './PageShell'
import BuildCard from './BuildCard'

const builds = [
  {
    photo: './coffee_bar.jpg',
    alt: "Jerry's coffee bar setup",
    title: 'The bar · Profitec Ride + DF64',
    caption:
      'A Profitec Ride espresso machine and a DF64 grinder. Single dose in, ' +
      'single dose out, so the grind stays where I set it.',
  },
]

function CoffeePage() {
  return (
    <PageShell
      page="coffee"
      title="Coffee"
      intro={
        'Picky coffee drinker. Most of the fun is at the bar rather than in the ' +
        'cup: dialing a grind, weighing a dose, and chasing a shot that repeats ' +
        'itself.'
      }
      heroExtra={
        <div className="build-list">
          {builds.map(build => (
            <BuildCard key={build.photo} photo={build.photo} alt={build.alt} title={build.title} caption={build.caption} />
          ))}
        </div>
      }
    />
  )
}

export default CoffeePage