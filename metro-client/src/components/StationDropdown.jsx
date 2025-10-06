import './Header.css';

export default function StationDropdown({
  label,
  value,
  onChange,
  options,
  disabled,
  id,
}) {
  return (
    <div className="station-selector">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="">-- Choose a station --</option>
        {options.map((s) => (
          <option key={s.name} value={s.name}>
            {s.name}
          </option>
        ))}
      </select>
    </div>
  );
}
