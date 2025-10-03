//import { useState } from "react";
import './App.css';
import MapExample from './components/MapExample';
import UserStaionSelect from './components/UserStationSelect';

function App() {


  return (
    <div className="App">
      <h1>Metro Trip Planner</h1>
      <UserStaionSelect/>
      <MapExample />
    </div>
  );
}

export default App;
