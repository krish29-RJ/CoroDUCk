# Best practices for CoroDUCk

The client is still at the scaffolding stage. Apply the guidance below as scenes and gameplay systems are implemented.

## World and gameplay

- Let the world layer detect encounters, the battle and capture systems resolve outcomes, and the UI display the result. Keep battle and capture calculations independent of React and Three.js so they can be exercised with a controlled random source.
- Keep reusable data such as creature definitions, NPC dialogue, encounter tables, and quest objectives separate from transient scene objects. Use stable IDs when maps, inventories, quests, and saves need to refer to the same content.
- When saves are introduced, store the data needed to restore progress and include a save format version. Verify that loading restores inventory, captured creatures, and quest progress once those systems exist.

## Rendering and assets

- Let the engine own the render loop, input listeners, and scene resources. Clean up animation frames, listeners, and unused Three.js resources when leaving a scene. Verify that remounting under React Strict Mode creates a single active loop.
- When adding a GLB asset, verify its scale, orientation, textures, and placement in the browser. Test collision separately when the model is meant to block movement.
- Keep editable Blender files under `assets-source/blender/` and browser exports under `client/public/assets/`. Reuse loaded models and textures where practical when placing repeated vegetation or props.

## Checks for gameplay changes

- Run `npm run lint` and `npm run build` from `client/`.
- For features that have been implemented, exercise the related flow in the browser. An encounter change can affect exploration, entering battle, resolving the outcome, and returning to the map.
- When changing a game rule, record the agreed behavior in the [game design document](GDD.md) and update any affected status notes in [AI_CONTEXT.md](../AI_CONTEXT.md).
