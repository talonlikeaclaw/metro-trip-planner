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
  // TODO: Modularize into single component and fix fetch "Stations are on different lines"

  // Fetch only station names for first dropdown
  useEffect(() => {
    async function fetchStations() {
      try {
        const res = await fetch('/api/stations');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setStations(data);
      } catch (err) {
        console.error('Error fetching stations:', err);
      }
    }

    fetchStations();
  }, []);

  useEffect(() => {
    async function fetchLineStations() {
      if (!start) return;

      const station = stations.find((s) => s.name === start);
      if (!station) return;

      try {
        const res = await fetch(`/api/lines/${station.line}/stations`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setLineStations(data);
      } catch (err) {
        console.error('Error fetching line stations:', err);
      }
    }

    fetchLineStations();
  }, [start, stations]);

  // Fetch metro route once we have tha start and end stations
  useEffect(() => {
    async function fetchRoute() {
      if (!start || !end) return;

      // Source: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/URLSearchParams
      const params = new URLSearchParams({ from: start, to: end });

      try {
        const res = await fetch(`/api/route?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setRoute(data);
      } catch (err) {
        console.error('Error fetching route:', err);
      }
    }

    fetchRoute();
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
