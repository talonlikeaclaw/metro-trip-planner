import { useState, useEffect } from 'react';
import './Header.css';

export default function UserStationSelect({
  start,
  setStart,
  end,
  setEnd,
  setRoute,
}) {
  const [stations, setStations] = useState([]);
  const [lineStations, setLineStations] = useState([]);

  // Fetch only station names for first dropdown
  useEffect(() => {
    fetch('/api/stations')
      .then((res) => res.json())
      .then((data) => setStations(data))
      .catch((err) => console.error('Error fetching stations:', err));
  }, []);

  useEffect(() => {
    if (!start) return;

    const station = stations.find((s) => s.name === start);
    if (!station) return;

    // Fetch all stations on same line with full data
    fetch(`/api/lines/${station.line}/stations`)
      .then((res) => res.json())
      .then((data) => setLineStations(data))
      .catch((err) => console.error('Error fetching line stations:', err));
  }, [start, stations]);

  // Fetch metro route once we have tha start and end stations
  useEffect(() => {
    if (!start || !end) return;

    // Source: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/URLSearchParams
    const params = new URLSearchParams({ from: start, to: end });

    fetch(`/api/route?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => setRoute(data))
      .catch((err) => console.error('Error fetching route:', err));
  }, [start, end, setRoute]);

  return (
    <>
      {/* First Station Selector */}
      <div className="station-selector">
        <p>Origin Station:</p>
        <select value={start} onChange={(e) => setStart(e.target.value)}>
          <option value="">-- Choose a start station --</option>
          {stations.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Second Station Selector */}
      <div className="station-selector">
        <p>Destination Station:</p>
        <select
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          disabled={!lineStations.length}
        >
          <option value="">-- Choose an end station --</option>
          {lineStations.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
