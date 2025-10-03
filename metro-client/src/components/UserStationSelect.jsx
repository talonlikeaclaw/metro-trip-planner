import { useState, useEffect } from 'react';

export default function UserStationSelect() {
  const [stations, setStations] = useState([]);
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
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

  return (
    <>
      {/* First Station Selector */}
      <div className="station">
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
      <div>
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
