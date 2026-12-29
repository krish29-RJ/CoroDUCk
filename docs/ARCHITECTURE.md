# Architecture

CoroDUCk is a browser game scaffold for map exploration, NPC interactions, and creature encounters. This page describes the current runtime and the intended responsibilities suggested by the repository layout.

## Current runtime

Vite serves [`client/index.html`](../client/index.html), which loads [`main.jsx`](../client/src/main.jsx). The entry point mounts [`App.jsx`](../client/src/App.jsx) in React Strict Mode. `App.jsx` renders [`MainMenu.jsx`](../client/src/components/Menus/MainMenu.jsx), which uses local React state for the menu, Play status screen, and About. Play is ready to be connected to the game engine when it is implemented. The client can run independently of the server and database scaffolding.

The game engine, world, entities, and gameplay systems are stub files. Three.js, Zustand, React Router DOM, and Howler are declared client dependencies available for future integration. See the [tech stack](TECH_STACK.md) for their current status.

## Client responsibilities

| Area | Intended responsibility |
| --- | --- |
| [`engine/`](../client/src/engine/) | `Game.js` is the intended engine entry point. `SceneManager.js` handles scene lifecycle, `InputManager.js` receives player input, and the renderer, camera, and collision modules support movement through a scene. `AssetLoader.js` is the place for loading models and textures. |
| [`world/`](../client/src/world/) | `MapLoader.js` and `WorldManager.js` cover map data and the active world. `NPCManager.js` covers NPCs in that world. `EncounterManager.js` covers entering a creature encounter from exploration. |
| [`entities/`](../client/src/entities/) | `Player.js`, `NPC.js`, and `Creature.js` represent the actors used by the world and gameplay systems. |
| [`systems/`](../client/src/systems/) | `BattleSystem.js` and `CaptureSystem.js` cover encounter outcomes. Separate modules cover dialogue, quests, inventory, audio, and saves. |
| [`components/`](../client/src/components/) | Contains the main menu and reserves folders for the HUD, battle UI, dialogue, and inventory. As those systems are implemented, the UI can send player choices to them and render their results. |

## Intended exploration and encounter flow

This diagram shows one way the existing stubs could connect. Encounter triggers, battle rules, and capture requirements are open design decisions in the [game design document](GDD.md).

```mermaid
flowchart LR
    Movement[Player movement] --> World[World exploration]
    World --> Encounter[Encounter Manager]
    Encounter --> Battle[Battle System]
    Battle -->|State and outcome| UI[Battle UI]
    UI -->|Player choice| Battle
    Battle -->|Capture attempt| Capture[Capture System]
    Capture -->|Capture result| Battle
    Battle -->|Encounter ends| World
```

In this flow, the world layer supplies encounter context, such as the active map and creature. The battle and capture systems resolve choices, and the battle UI displays the result. NPC interactions follow a separate path through the world and dialogue systems, with quest or inventory updates where the interaction calls for them. The save system is the intended place to persist progress such as location, captured creatures, inventory, and quest state. The storage mechanism and save format are still open.

## World assets and supporting code

- [`client/public/assets/`](../client/public/assets/) contains the main-menu image and placeholder folders for future game assets. GLB models and terrain textures are not currently included. The `maps/` folder is reserved for map data that can describe where future assets appear. [`assets-source/blender/`](../assets-source/blender/) is reserved for editable source files.
- [`shared/`](../shared/) reserves directories for schemas, constants, and battle logic that could be reused across runtimes when needed.
- [`server/`](../server/) and [`database/`](../database/) reserve space for backend code and persistence. The server entry point, SQL schema, and seed files are placeholders. API routes, database tables, and deployment details are still open.
- [`tools/`](../tools/) contains Python stubs for validating maps, optimizing assets, and simulating battles.
