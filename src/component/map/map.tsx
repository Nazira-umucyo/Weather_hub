import './map.css'

interface MapProps {
  lat?: number
  lng?: number
}

export default function Map({ lat = -1.9441, lng = 30.0619 }: MapProps) {
  const offset = 0.01
  const left = lng - offset
  const bottom = lat - offset
  const right = lng + offset
  const top = lat + offset

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <div className="map-container">
      <h2 className="map-heading">Map</h2>

      <div className="map-iframe-wrap">
        <iframe title="OpenStreetMap" src={mapUrl} className="map-iframe" />
      </div>
    </div>
  )
}