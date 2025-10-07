import './RouteOverview.css';

export default function RouteBlock({ station, selectedStation }) {
  const isActive = station.name === selectedStation;

  return (
    <>
      <section className="route-item">
        <div
          className={`route-block ${isActive ? 'active' : ''}`}
          style={{ backgroundColor: station.line.toLowerCase() }}
        ></div>
        <p className="station-name">{station.name}</p>
      </section>
    </>
  );
}
