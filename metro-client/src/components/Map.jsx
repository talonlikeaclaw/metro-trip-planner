import { MapContainer, TileLayer } from 'react-leaflet';
import MetroMarkers from './MetroMarkers';
import 'leaflet/dist/leaflet.css';
import './Map.css';

// See https://www.youtube.com/watch?v=jD6813wGdBA if you want to customize the map
// further (optional)

export default function Map({ route, setSelectedStation }) {
  const attribution =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div className="ui-container">
      <MapContainer
        center={[45.5, -73.6]}
        zoom={12}
        zoomControl={true}
        updateWhenZooming={false}
        updateWhenIdle={true}
        preferCanvas={true}
        minZoom={10}
        maxZoom={16}
        className="leaflet-container"
      >
        <TileLayer attribution={attribution} url={tileUrl} />
        {route && route.stations && (
          <MetroMarkers
            route={route}
            setSelectedStation={setSelectedStation}
          />
        )}
      </MapContainer>
    </div>
  );
}
