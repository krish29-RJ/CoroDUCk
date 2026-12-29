# CoroDUCk project context

The repository suggests a browser game centered on map exploration and creature encounters. Module names indicate plans for NPC dialogue, battles, creature capture, quests, inventory, audio, and saved progress. Treat these as design signals while the [game design document](docs/GDD.md) is still a heading-only placeholder. Story, controls, combat rules, capture mechanics, and progression are open questions in the available project files.

## What exists today

- `client/src/main.jsx` mounts `App.jsx` in React Strict Mode. `App.jsx` renders `client/src/components/Menus/MainMenu.jsx`, which uses local state to switch between the menu, a Play status screen, and About.
- `client/src/engine/` has stubs for the game loop entry point, rendering, camera, input, scene management, collision, and asset loading.
- `client/src/world/` has stubs for loading maps and managing the world, NPCs, and encounters. `client/src/entities/` reserves files for the player, NPCs, and creatures.
- `client/src/systems/` has stubs for battle, capture, dialogue, quests, inventory, audio, and saves. `client/src/components/` contains the main menu and reserves folders for the HUD, dialogue, battle UI, and inventory.
- `client/public/assets/` contains the woodland pond image used by the main menu and placeholder directories for future assets. GLB models and the terrain texture are not currently included.
- `server/`, `database/`, `shared/`, and `tools/` are scaffolding. There are no implemented API routes, database tables, shared battle rules, or tooling workflows in those directories yet.

## Where to work

Use `engine/` for scene and frame lifecycle code, `world/` for maps and encounters, `entities/` for player and creature data, and `systems/` for gameplay rules and state transitions. Use React components for on-screen interfaces such as menus and dialogue. These boundaries follow the existing directory layout and can be refined as the game takes shape.

Use [AGENTS.md](AGENTS.md) for repository workflow and [the tech stack](docs/TECH_STACK.md) for dependency details. When a feature gets implemented, update its status in this file and the player-facing description in the [README](README.md).
