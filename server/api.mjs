import express from 'express';
import { getStationData } from './read.mjs';

const app = express();
const port = 3000;

const stationData = await getStationData();
console.log(stationData);

//Remove this test route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(function (req, res) {
  res.status(404).json({error: 'Sorry can\'t find that!'});
});

app.listen(port, () => {
  console.log(`Example app app listening at http://localhost:${port}`);
});
