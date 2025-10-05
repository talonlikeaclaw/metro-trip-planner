/**
 * Returns all metro stations between two specified stations on the same line.
 *
 * @param {Array<Object>} stationData - Full list of station objects.
 * @param {string} from - The name of the starting station.
 * @param {string} to - The name of the destination station.
 * @returns {Object} A result object with either:
 *  {
 *     line: string,
 *     stations: Array<Object>
 *  }
 *  { error: 'NotFound' } // One or both stations were not found
 *  { error: 'DifferentLines' } // Stations are not on the same metro line
 *  { error: 'InternalError' } // If an unexpected error occurs
 */
export function getStationsBetween(stationData, from, to) {
  try {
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
    const low = Math.min(i, j);
    const high = Math.max(i, j);

    let route = lineStations.slice(low, high + 1);

    if (i > j) {
      route = route.reverse();
    }

    return { line: fromStation.line, stations: route };
  } catch (err) {
    console.error('Unexpected error in getStationsBetween:', err);
    return { error: 'InternalError' };
  }
}
