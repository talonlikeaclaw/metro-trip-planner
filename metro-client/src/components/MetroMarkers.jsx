import { Icon } from 'leaflet';
import { Marker, Popup, Polyline } from 'react-leaflet';

import markerImage from '../assets/marker-icon.png';
import StationInfo from './StationInfo';

const customIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [38, 38],
  iconAnchor: [22, 30],
});

export default function MetroMarkers({ route, setSelectedStation }) {
  if (!route || !route.stations) return null;

  const points = route.stations.map((station) => [station.lat, station.lng]);
  return (
    <>
      {route.stations.map((station) => (
        <Marker
          key={station.name}
          position={[station.lat, station.lng]}
          icon={customIcon}
          eventHandlers={{
            click: () => {
              setSelectedStation(station.name);
            },
            popupclose: () => {
              setSelectedStation('');
            },
          }}
        >
          <Popup>
            <StationInfo station={station} />
          </Popup>
        </Marker>
      ))}
      <Polyline
        pathOptions={{ color: route.line.toLowerCase() }}
        positions={points}
      />
    </>
  );
}
