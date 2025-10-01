import express from 'express';
import { getStationData } from './read.mjs';

const app = express();
const port = 3042;

const stationData = await getStationData();

//Remove this test route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/stations', (req, res) => {
  res.json(stationData.map(({ name, line }) => ({ name, line })));
});

app.get('/api/lines/:line/stations', (req, res) => {
  // Validate line param
  const lineParam = req.params.line?.trim();

  if (!lineParam) {
    return res
      .status(400)
      .json({ error: 'BadRequest', message: 'Line is required' });
  }

  // Normalize param to match LINE_MAP format
  const normalized =
    lineParam.charAt(0).toUpperCase() + lineParam.slice(1).toLowerCase();

  const stationsOnLine = stationData.filter(
    (station) => station.line === normalized
  );

  if (stationsOnLine.length === 0) {
    return res.status(404).json({
      error: 'NotFound',
      message: `No stations found for line ${lineParam}`,
    });
  }

  res.json(stationsOnLine);
});

app.use(function (req, res) {
  res.status(404).json({ error: 'NotFound', message: 'Resource not found' });
});

app.listen(port, () => {
  console.log(
    `Metro planner backend app listening at http://localhost:${port}`
  );
});
