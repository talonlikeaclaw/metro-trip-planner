import express from 'express';
import { getStationData } from './read.mjs';
import { getStationsBetween } from './helpers.mjs';

const app = express();
const port = 3042;

let server;
let stationData;

/**
 * @route GET /api/stations
 * @description Returns a simplified list of all metro station names.
 *              Used to populate the first dropdown (starting station).
 * @returns {Array<{name: string}>}
 */
app.get('/api/stations', (req, res, next) => {
  try {
    const stationNames = stationData.map(({ name }) => name );
    res.json(stationNames);
  } catch (err) {
    next(err);
  }
});

/**
 * @route GET /api/lines/:station/stations
 * @description Returns all stations that share a line with a given station.
 *              Used to populate the second dropdown once the origin station is selected.
 * @param {string} line - The name of a station
 * @returns {Array<{name: string}>}
 */
app.get('/api/lines/:station/stations', (req, res, next) => {
  try {
    // Validate station param
    const stationParam = req.params.station?.trim();

    if (!stationParam) {
      return res
        .status(400)
        .json({ error: 'BadRequest', message: 'Station is required' });
    }

    // Find the station by case-insensitive match
    const station = stationData.find(
      ({ name }) => name.toLowerCase() === stationParam.toLowerCase()
    );

    if (!station) {
      return res.status(404).json({
        error: 'NotFound',
        message: `Station ${stationParam} not found`,
      });
    }

    const stationsOnLine = stationData
      .filter(({ line }) => line === station.line)
      .map(({ name }) => name);

    if (stationsOnLine.length === 0) {
      return res.status(404).json({
        error: 'NotFound',
        message: `No stations found on the line for ${stationParam}`,
      });
    }

    res.json(stationsOnLine);
  } catch (err) {
    next(err);
  }
});

/**
 * @route GET /api/route
 * @description Returns the list of stations between two points on the same metro line.
 *              Expects query parameters ?from=<station>&to=<station>.
 * @query {string} from - Starting station name.
 * @query {string} to - Destination station name.
 * @returns {Object}
 * {
 *   line: string,
 *   from: string,
 *   to: string,
 *   count: number,
 *   stations: Array<{ name, line, lat, lng }>
 * }
 */
app.get('/api/route', (req, res, next) => {
  try {
    // Validate request (route?from=...&to=...)
    const from = (req.query.from || '').trim();
    const to = (req.query.to || '').trim();

    if (!from || !to) {
      return res.status(400).json({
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
  } catch (err) {
    next(err);
  }
});

// Serve the built React client (in production)
app.use(express.static('../metro-client/dist'));

/**
 * Default 404 handler for any undefined routes.
 */
app.use(function (req, res) {
  res.status(404).json({ error: 'NotFound', message: 'Resource not found' });
});

/**
 * Global error handler middleware.
 * Prevents the server from crashing and only provides error details in dev mode.
 */
// eslint-disable-next-line no-unused-vars
app.use(function (err, req, res, next) {
  console.error(err.stack);

  const isDev = req.app.get('env') === 'development';
  let error;

  if (isDev) {
    error = {
      status: err.status || 500,
      message: err.message,
      stack: err.stack,
    };
  } else {
    error = {
      status: err.status || 500,
      message: 'Internal Server Error',
    };
  }

  res.status(err.status || 500);
  res.json({ error });
});

/**
 * Graceful shutdown on process termination signals.
 * Closes the HTTP server to stop accepting new requests.
 */
function handleShutdown(signal) {
  console.debug(`${signal} signal received: closing HTTP server`);
  if (server) {
    server.close(() => {
      console.debug('HTTP server closed');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));

/**
 * Initializes station data from the STM dataset before starting the server.
 * The server will not start if the dataset fails to load.
 */
try {
  stationData = await getStationData();

  if (!stationData || stationData.length === 0) {
    throw new Error('Station data is empty or unavailable');
  }

  server = app.listen(port, () => {
    console.log(`Metro planner backend listening at http://localhost:${port}`);
  });
} catch (err) {
  console.error('Failed to start server:', err.message);
  process.exit(1);
}
