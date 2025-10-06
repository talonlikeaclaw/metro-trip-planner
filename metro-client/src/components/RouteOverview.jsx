import RouteBlock from './RouteBlock';
import './RouteOverview.css';

export default function RouteView({ route }) {
  if (!route || !route.stations) return null;

  return (
    <>
      <section className="route-overview">
        {route &&
          route.stations.map((station) => (
            <RouteBlock key={station.name} station={station} />
          ))}
      </section>
    </>
  );
}
