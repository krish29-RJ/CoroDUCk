# Tech stack

The current app is a JavaScript and JSX client. [client/package.json](../client/package.json) declares the dependencies and scripts. [client/package-lock.json](../client/package-lock.json) records the resolved versions listed below.

| Technology | Resolved version | Role and status |
| --- | --- | --- |
| React and React DOM | 19.3.1 | Render the main menu. The entry point mounts the app in Strict Mode. |
| Vite and its React plugin | 8.4.5 and 6.4.0 | Run the development server and build the client. |
| Three.js | 0.188.0 | Declared for 3D rendering. The game renderer and asset loader are stubs. |
| React Router DOM | 7.18.8 | Declared for client-side routing. The current app has no routes. |
| Zustand | 5.1.1 | Available for shared client state. The stores directory has no implementations yet. |
| Howler | 2.2.4 | Available for browser audio. The audio system is a stub. |
| ESLint | 10.17.0 | Checks JavaScript and JSX with React Hooks and React Refresh rules. |
| Vitest | 5.1.2 | Declared as a development dependency. No test script or suite is checked in. |

## Development commands

Use Node.js 24 with npm and run these commands from `client/`.

| Command | What it does |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile. |
| `npm run dev` | Start Vite for local development. |
| `npm run lint` | Check the client with ESLint. |
| `npm run build` | Produce a client build in `client/dist/`. |
| `npm run preview` | Serve the built client locally. Run the build first. |

## Assets and supporting code

- **3D assets.** No GLB models are currently included. `assets-source/blender/` is reserved for Blender sources, with optimized browser exports intended for `client/public/assets/`.
- **Textures.** The main-menu image is `client/public/assets/menu/woodland-pond.webp`. No terrain texture is currently included.
- **Backend and storage.** `server/server.js` and the SQL schema and seed files are placeholders. A server framework and database engine are still unspecified.
- **Development tools.** `tools/` contains Python stubs for asset optimization, map validation, and battle simulation. They do not run as part of the client build.
