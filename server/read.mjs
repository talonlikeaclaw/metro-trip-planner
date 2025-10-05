import fs from 'node:fs/promises';

const filePath = './data/stm_arrets_sig.geojson';

const LINE_MAP = {
  1: 'Green',
  2: 'Orange',
  4: 'Yellow',
  5: 'Blue',
};

/**
 * Reads and parses the stm_arrets_sig.geojson dataset from disk.
 *
 * @returns {Promise<Object>} Parsed JSON object.
 *   Returns an empty object if the file cannot be read or parsed.
 */
async function getFileData() {
  try {
    const fileData = await fs.readFile(filePath, 'utf8');
    return JSON.parse(fileData);
  } catch (err) {
    console.error(err);
    return {};
  }
}

/**
 * Extracts and filters out non-metro entries and gets necessary fields.
 *
 * @returns {Promise<Array<Object>>} A list of simplified metro station objects:
 * [
 *   { name: string, line: string, lat: number, lng: number }
 * ]
 *     Returns an empty array if extraction and filtering fails.
 */
export async function getStationData() {
  try {
    const data = await getFileData();
    const featureData = data.features;

    // Get only metro stations
    const stationData = featureData.filter((stop) =>
      ['1', '2', '4', '5'].includes(stop.properties.route_id)
    );

    // Get only necessary data
    const processedStationData = stationData.map((station) => {
      const lineNumber = Number(station.properties.route_id);
      return {
        name: station.properties.stop_name,
        line: LINE_MAP[lineNumber] ?? lineNumber,
        lat: station.geometry.coordinates[1],
        lng: station.geometry.coordinates[0],
      };
    });

    return processedStationData;
  } catch (err) {
    console.error('Error processing STM station data:', err);
    return [];
  }
}
