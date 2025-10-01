import express from 'express';
import { getStationData } from './read.mjs';

const app = express();
const port = 3042;

const stationData = await getStationData();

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

app.get('/api/route', (req, res) => {
  // Validate request (route?from=...&to=...)
  const from = req.query.from.trim();
  const to = req.query.to.trim();
  if (!from || !to) {
    res
      .status(400)
      .json({
        error: 'BadRequest',
        message: 'Missing from and to query params',
      });
  }

  const fromStation = stationData.filter((station) => station.name === from);
  const toStation = stationData.filter((station) => station.name === to);

  // Validate stations exist
  if (!fromStation) {
    res
      .status(404)
      .json({ error: 'NotFound', message: `Station not found: ${from}` });
  }

  if (!toStation) {
    res
      .status(404)
      .json({ error: 'NotFound', message: `Station not found: ${to}` });
  }

  // Validate they are on the same line
  if (fromStation.line !== toStation.line) {
    res
      .status(400)
      .json({
        error: 'BadRequest',
        message: 'Stations are not on the same line',
      });
  }

  // TODO: slice the array from -> to

  res.json({
    line: fromStation.line,
    from: fromStation.name,
    to: toStation.name,
    stations: [],
  });
});

app.use(function (req, res) {
  res.status(404).json({ error: 'NotFound', message: 'Resource not found' });
});

if (!stationData || stationData.length > 0) {
  app.listen(port, () => {
    console.log(
      `Metro planner backend app listening at http://localhost:${port}`
    );
  });
}
