# Working on CoroDUCk

Read [AI_CONTEXT.md](AI_CONTEXT.md) for the current game scope and implementation status. The runnable entry point is the React client in `client/`. For setup and available commands, see the [README](README.md).

## Where changes belong

- Put rendering, input, camera, collision, scene lifecycle, and asset loading under `client/src/engine/`.
- Put maps, NPC placement, and encounter triggers under `client/src/world/`. Put player, NPC, and creature representations under `client/src/entities/`.
- Keep battle, capture, dialogue, quests, inventory, audio, and saves in their corresponding `client/src/systems/` modules as they are implemented. Put the menus and HUD that present these systems under `client/src/components/`.
- Use built assets from `client/public/assets/`. The `assets-source/blender/` directory is available for editable model sources. Keep existing asset URLs stable when adding models to a scene.
- Check confirmed game rules against [docs/GDD.md](docs/GDD.md) as it develops. Treat module stubs and asset filenames as clues about intended work.

## Verifying changes

Run `npm run lint` and `npm run build` from `client/` for client code changes. For changes that affect what players see or do, run `npm run dev` and exercise the affected interaction in the browser. Vitest is declared in the client manifest. The project has no `npm test` script yet.

See [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md) for guidance on scene lifecycle, game rules, and assets.
