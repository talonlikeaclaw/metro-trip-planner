import fs from 'node:fs/promises';

const filePath = './data/stm_arrets_sig.geojson';

async function getFileData() {
  try {
    const fileData = await fs.readFile(filePath, 'utf8');
    return JSON.parse(fileData);
  } catch (err) {
    console.error(err);
    return {};
  }
}
