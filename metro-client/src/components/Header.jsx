import UserStationSelect from './UserStationSelect';
import './Header.css';

export default function Header({ start, setStart, end, setEnd, setRoute }) {
  return (
    <div className="header">
      <h1 id="app-title">Metro Trip Planner</h1>
      <h3 id="app-subtitle">Select Start and End Stations</h3>
      <div id="select-box">
        <UserStationSelect
          start={start}
          setStart={setStart}
          end={end}
          setEnd={setEnd}
          setRoute={setRoute}
        />
      </div>
    </div>
  );
}
