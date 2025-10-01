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
app.use(function (req, res) {
  res.status(404).json({ error: 'Sorry cannot find that' });
});

app.listen(port, () => {
  console.log(`Metro planner backend app listening at http://localhost:${port}`);
});
