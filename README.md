# CoroDUCk

CoroDUCk is an early-stage browser game scaffold for world exploration and creature encounters. The project layout points toward exploring maps, meeting NPCs, and battling and capturing creatures. It also reserves space for dialogue, quests, inventory, audio, and save progress.

The client opens to the CoroDUCk main menu. Play shows the current development status, and About describes the planned creature adventure. The menu uses a woodland pond image. Game models and terrain textures are not currently included; gameplay modules and asset folders are placeholders for future development.

## Run the client

Use Node.js 24 and npm. From the project root, run the commands below and open the local URL printed by Vite.

```sh
cd client
npm ci
npm run dev
```

From `client/`, run `npm run lint` to check the JavaScript and `npm run build` to build the client. The current client runs on its own without a server or database.

## Repository layout

| Path | Purpose |
| --- | --- |
| `client/src/` | React entry point and scaffolding for the game engine, world, entities, gameplay systems, and UI |
| `client/public/assets/` | Main-menu image and placeholder directories for future game assets |
| `assets-source/blender/` | Reserved for editable Blender source files |
| `server/`, `database/`, `shared/` | Scaffolding for backend code, persistence, and shared game logic or data |
| `tools/` | Python stubs for map validation, asset optimization, and battle simulation |

## Project documentation

- [Game context for contributors and AI assistants](AI_CONTEXT.md)
- [Repository guidance for AI coding agents](AGENTS.md)
- [Game design document](docs/GDD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Tech stack](docs/TECH_STACK.md)
- [Best practices](docs/BEST_PRACTICES.md)
