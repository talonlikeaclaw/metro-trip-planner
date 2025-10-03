import express from 'express';
import { getStationData } from './read.mjs';
import { getStationsBetween } from './helpers.mjs';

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
  const from = (req.query.from || '').trim();
  const to = (req.query.to || '').trim();

  if (!from || !to) {
    res.status(400).json({
      error: 'BadRequest',
      message: 'Missing `from` and/or `to` query params',
    });
  }

  const result = getStationsBetween(stationData, from, to);

  if (result.error === 'NotFound') {
    return res.status(404).json({
      error: 'NotFound',
      message: 'One or both stations not found',
    });
  }
  if (result.error === 'DifferentLines') {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'Stations are on different lines',
    });
  }

  res.json({
    line: result.line,
    from: from,
    to: to,
    count: result.stations.length,
    stations: result.stations,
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
