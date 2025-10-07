import UserStationSelect from './UserStationSelect';
import './Header.css';

export default function Header({ start, setStart, end, setEnd, setRoute, error, setError }) {
  return (
    <div className="header">
      <h1 id="app-title">Metro Trip Planner</h1>
      <h2 id="app-subtitle">Select Start and End Stations</h2>
      <div id="select-box">
        <UserStationSelect
          start={start}
          setStart={setStart}
          end={end}
          setEnd={setEnd}
          setRoute={setRoute}
          setError={setError}
        />
      </div>
      {error && <p className="error-banner">{error}</p>}
    </div>
  );
}
