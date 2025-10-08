# Metro Trip Planner (Talon Dunbar)

## Overview

A full-stack STM metro trip planner that lets users choose a start and end station, visualize the route on an interactive Leaflet map, and read station info fetched from Wikipedia.

### Example Image

![Example Image](assets/example-image.png)

## Requirements

- Origin select dropdown is populated with only station names for optimization.
- Select an origin STM metro station, then choose a destination from the same line.
- Destination select is populated with only station names for optimization.
- Fetch STM station data from the Express API (`/api/stations`, `/api/lines/:line/stations`, `/api/route`).
- Display all stations on the route, highlight the current selection, and render markers/polyline on the map.
- Load supplementary station details from the Wikipedia Search API.
- Serve the built React app from the Express server in production and support the Vite proxy during development.

## Tech Stack

- Client: React, Vite, react-leaflet, Leaflet
- Server: Express, Node.js
- Data: STM `stm_arrets_sig.geojson`, Wikipedia Search API

## Setup

### Prerequisites

- Git
- Node.js

### Production

```bash
npm run build
```

This script installs dependencies for both projects, builds the client into `metro-client/dist`, and installs server dependencies.

```bash
NODE_ENV=production node --watch api.mjs
```
Open [http://localhost:3042](http://localhost:3042) after running the server to view the app.

### Development

Run the Express API (server):

```bash
cd server
NODE_ENV=development node  api.mjs
```

Run the React client (Vite):
```bash
cd metro-client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) after running both servers to view the app.

## API Overview

- `GET /api/stations` → `{ name, line }[]`
- `GET /api/lines/:line/stations` → `{ name, line, lat, lng }[]`
- `GET /api/route?from=A&to=B` → `{ line, from, to, count, stations[] }`

## Wikipedia Integration

Requests use `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&list=search&formatversion=2&srsearch=<Name_Station>` with header `Api-User-Agent: talon.dunbar@dawsoncollege.qc.ca`.

## Attributions

- STM Open Data: `stm_arrets_sig.geojson`
- Leaflet and react-leaflet for mapping
- Marker icon adapted from Leaflet default assets
- Wikipedia Search API for station descriptions
- [MDN Docs innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations)
- [Stackoverflow](https://stackoverflow.com/questions/7394748/whats-the-right-way-to-decode-a-string-that-has-special-html-entities-in-it/7394787#7394787)
- [MDN Docs URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/URLSearchParams)

## Known Issues / Future Enhancements

- Does not yet support multi-line transfers (stretch goal).
- Wikipedia search occasionally returns non-optimal snippets for stations with generic names.