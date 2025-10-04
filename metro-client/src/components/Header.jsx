import UserStationSelect from './UserStationSelect';

export default function Header({ start, setStart, end, setEnd, setRoute }) {
  return (
    <div className="header">
      <h1>Metro Trip Planner</h1>
      <UserStationSelect
        start={start}
        setStart={setStart}
        end={end}
        setEnd={setEnd}
        setRoute={setRoute}
      />
    </div>
  );
}
