import './RouteOverview.css';

export default function RouteBlock({ station }) {
  return (
    <>
      <section className="route-item">
        <div className="route-block" style={{ backgroundColor: station.line }}></div>
        <p className="station-name">{station.name}</p>
      </section>
    </>
  );
}
