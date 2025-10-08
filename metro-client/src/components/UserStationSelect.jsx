import { useState, useEffect } from 'react';
import './Header.css';
import StationDropdown from './StationDropdown';

export default function UserStationSelect({
  start,
  setStart,
  end,
  setEnd,
  setRoute,
  setError,
}) {
  const [stations, setStations] = useState([]);
  const [lineStations, setLineStations] = useState([]);

  /**
   * Infers metro line based on the station’s index in STM data order.
   * The STM dataset is grouped by line:
   *   - First 27 → Green
   *   - Next 31 → Orange
   *   - Next 3  → Yellow
   *   - Remaining → Blue
   */
  function getLineByIndex(index) {
    if (index < 27) {
      return 'Green';
    } else if (index < 27 + 31) {
      return 'Orange';
    } else if (index < 27 + 31 + 3) {
      return 'Yellow';
    } else {
      return 'Blue';
    }
  }

  /**
   * Reset downstream selections when the origin station changes.
   *
   * @param {string} nextStart - The next origin station.
   */
  function handleStartChange(nextStart) {
    setStart(nextStart);
    setEnd('');
    setLineStations([]);
    setRoute(null);
    setError('');
  }

  // Fetch only station names for first dropdown
  useEffect(() => {
    async function fetchStations() {
      try {
        const res = await fetch('/api/stations');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setStations(data);
        setError('');
      } catch (err) {
        console.error('Error fetching stations:', err);
        setError('Unable to load stations. Please refresh the page.');
      }
    }

    fetchStations();
  }, [setError]);

  // Fetch all stations on the line after origin is selected
  useEffect(() => {
    if (!start) return;

    async function fetchLineStations() {
      try {
        const stationIndex = stations.indexOf(start);
        const line = getLineByIndex(stationIndex);
        const res = await fetch(`/api/lines/${line}/stations`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setLineStations(data);
        setError('');
      } catch (err) {
        console.error('Error fetching line stations:', err);
        setRoute(null);
        setLineStations([]);
        setError(
          'Unable to load stations for that line. Please choose another origin.'
        );
      }
    }

    fetchLineStations();
  }, [start, stations, setError, setRoute]);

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
        setError('');
      } catch (err) {
        console.error('Error fetching route:', err);
        setRoute(null);
        setError('Unable to calculate that route.');
      }
    }

    fetchRoute();
  }, [start, end, setRoute, setError]);

  return (
    <>
      {/* First Station Selector */}
      <StationDropdown
        id="start-station"
        label="Origin Station:"
        value={start}
        onChange={handleStartChange}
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
