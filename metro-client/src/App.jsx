//import { useState } from "react";
import './App.css';
import MapExample from './components/MapExample';
import { useEffect, useState } from 'react';

function App() {
  const [stations, setStations] = useState([]);
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [lineStations, setLineStations] = useState([]);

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

    fetch(`/api/lines/${station.line}/stations`)
      .then((res) => res.json())
      .then((data) => setLineStations(data))
      .catch((err) => console.error('Error fetching line stations:', err));
  }, [start, stations]);

  return (
    <div className="App">
      <h1>Metro Trip Planner</h1>
      <select value={start} onChange={(e) => setStart(e.target.value)}>
        <option value="">-- Choose a start station --</option>
        {stations.map((s) => (
          <option key={s.name} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>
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
      <MapExample />
    </div>
  );
}

export default App;
