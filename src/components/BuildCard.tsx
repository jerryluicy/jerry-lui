type BuildCardProps = {
  photo: string
  alt: string
  title: string
  caption: string
}

function BuildCard({ photo, alt, title, caption }: BuildCardProps) {
  return (
    <div className="build-card">
      <img className="build-photo" src={photo} alt={alt} />
      <h2 className="build-title">{title}</h2>
      <p className="build-caption">{caption}</p>
    </div>
  )
}

export default BuildCard
