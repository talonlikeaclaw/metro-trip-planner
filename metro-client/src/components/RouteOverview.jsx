import RouteBlock from './RouteBlock';
import './RouteOverview.css';

export default function RouteOverview({ route, selectedStation }) {
  if (!route || !route.stations) return null;

  const line = route.stations[0].line;

  return (
    <>
      <section id="route-section">
        <h3 id="route-overview-header" style={{ color: line }}>
          {line} Line: {route.count} stations
        </h3>
        <section id="route-overview">
          {route &&
            route.stations.map((station) => (
              <RouteBlock key={station.name} station={station} selectedStation={selectedStation}/>
            ))}
        </section>
      </section>
    </>
  );
}
