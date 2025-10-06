import { useState, useEffect } from 'react';
import './Header.css';
import StationDropdown from './StationDropdown';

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
      <StationDropdown
        id="start-station"
        label="Origin Station:"
        value={start}
        onChange={setStart}
        options={stations}
      />

      {/* Second Station Selector */}
      <StationDropdown
        id="end-station"
        label="Destination Station:"
        value={end}
        onChange={setEnd}
        options={lineStations}
        disabled={!lineStations.length}
      />
    </>
  );
}
