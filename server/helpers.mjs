export function getStationsBetween(stationData, from, to) {
  // Validate stations
  const fromStation = stationData.find((s) => s.name === from);
  const toStation = stationData.find((s) => s.name === to);

  if (!fromStation || !toStation) {
    return { error: 'NotFound' };
  }

  if (fromStation.line !== toStation.line) {
    return { error: 'DifferentLines' };
  }

  // Filter line stations and get indices
  const lineStations = stationData.filter((s) => s.line === fromStation.line);

  const i = lineStations.findIndex((s) => s.name === fromStation.name);
  const j = lineStations.findIndex((s) => s.name === toStation.name);

  // Determine order (forwards, backwards)
  let low;
  let high;

  if (i < j) {
    low = i;
    high = j;
  } else {
    low = j;
    high = i;
  }

  const route = lineStations.slice(low, high + 1);

  return { line: fromStation.line, stations: route };
}
