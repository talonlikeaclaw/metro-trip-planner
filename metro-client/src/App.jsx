//import { useState } from "react";
import './App.css';
import Map from './components/Map';
import Header from './components/Header';
import { useState } from 'react';
import RouteOverview from './components/RouteOverview';

function App() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [route, setRoute] = useState(null);
  const [selectedStation, setSelectedStation] = useState('');

  return (
    <div className="App">
      <Header
        start={start}
        setStart={setStart}
        end={end}
        setEnd={setEnd}
        setRoute={setRoute}
      />
      <RouteOverview route={route} selectedStation={selectedStation} />
      <Map route={route} setSelectedStation={setSelectedStation} />
    </div>
  );
}

export default App;
