# Sacred Interactive Map

[![Netlify Status](https://api.netlify.com/api/v1/badges/a1189e1c-2d64-41fd-8b5d-c782f7e07ed2/deploy-status)](https://app.netlify.com/projects/sacredmap/deploys)

**[Open the live map](https://sacredmap.netlify.app/)**

Explore the world of *Sacred Underworld* with an interactive map. Search for locations, filter map markers by category, and select markers to view details or share a link to a location.

## Run locally

You need Node.js and Yarn 4.19.0. The repository declares its Yarn version in `package.json`; with Corepack installed, enable it and install dependencies:

```sh
corepack enable
yarn install
yarn dev
```

Vite prints the local development URL in the terminal.

## Project scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Start the Vite development server. |
| `yarn build` | Type-check the project and create a production build in `dist/`. |
| `yarn preview` | Preview the production build locally (run `yarn build` first). |
| `yarn lint` | Run ESLint. |
| `yarn test` | Run the Vitest test suite. |
| `yarn test:watch` | Run tests in watch mode. |
| `yarn prettier` | Format files with Prettier. This script formats the whole repository. |

## Development reference

The map is 50944x25600 pixels, or 199x100 tiles at 256x256 pixels each.

The following corner correspondences are used to translate map coordinates to game coordinates:

```text
25608,0 = 0,0
0,12672 = 0,6400
51216,12672 = 6400,0
25608,25344 = 6400,6400
```

### Environment variables

| Name | Default | Description |
| --- | --- | --- |
| `VITE_SHOULD_DRAW_TILE_EDGES` | `false` | Draw borders around map tiles. |
| `VITE_SHOULD_DRAW_COORDS` | `false` | Show coordinates near the cursor. |
| `VITE_SHOULD_USE_GAME_COORDS` | `false` | Show game coordinates instead of map coordinates. Only applies when `VITE_SHOULD_DRAW_COORDS` is `true`. |
