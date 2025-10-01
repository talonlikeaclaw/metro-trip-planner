import fs from 'node:fs/promises';

const filePath = './data/stm_arrets_sig.geojson';

const LINE_MAP = {
  1: 'Green',
  2: 'Orange',
  4: 'Yellow',
  5: 'Blue',
};

async function getFileData() {
  try {
    const fileData = await fs.readFile(filePath, 'utf8');
    return JSON.parse(fileData);
  } catch (err) {
    console.error(err);
    return {};
  }
}

export async function getStationData() {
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
}
