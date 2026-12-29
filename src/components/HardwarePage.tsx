import PageShell from './PageShell'
import BuildCard from './BuildCard'

const builds = [
  {
    photo: './rtx4080.jpg',
    alt: "Jerry's RTX 4080 PC build",
    title: 'RTX 4080',
    caption: 'This site is one of the things it produced thanks to local AI models.',
  },
  {
    photo: './gtx1080.jpg',
    alt: "Jerry's GTX 1080 PC build",
    title: 'GTX 1080',
    caption:
      'The GTX 1080 launch felt like a leap, a huge jump over the R9 390, and I ' +
      'lined up late at night to get one. It still earns its place on the desk.',
  },
  {
    photo: './r9390.jpg',
    alt: "Jerry's R9 390 PC build",
    title: 'R9 390 + i7-4790K',
    caption:
      'An R9 390 paired with an i7-4790K, in a Fractal Design Node 804. A good ' +
      'NAS case, since it holds eight 3.5 inch drives.',
  },
]

function HardwarePage() {
  return (
    <PageShell
      page="hardware"
      title="Tech & Hardware"
      intro={
        'The RTX 4080 runs local AI LLMs, and this site is one of the examples they ' +
        'generated. Alongside it sit the GTX 1080 and the R9 390 builds.'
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

export default HardwarePage