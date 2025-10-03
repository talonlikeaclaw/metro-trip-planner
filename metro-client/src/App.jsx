//import { useState } from "react";
import './App.css';
import MapExample from './components/MapExample';
import { useEffect, useState } from 'react';

function App() {
  const [stations, setStations] = useState([]);

  useEffect(() => {
    fetch('/api/stations')
      .then((res) => res.json())
      .then((data) => setStations(data))
      .catch((err) => console.error('Error fetching stations:', err));
  }, []);

  return (
    <div className="App">
      <h1>Metro Trip Planner</h1>
      <select>
        {stations.map((s) => (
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
