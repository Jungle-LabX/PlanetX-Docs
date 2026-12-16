# Runtime Preview and Budget

Runtime Preview is a gameplay-independent render host used to present an External Level Section's Ground content in Orbit or Transition worlds.

## Loading lifecycle

`APlanetXRuntimePreviewActor` can move through Idle, LoadingRoot, LoadingPayloads, LoadingResources, Realizing, WaitingForRender, Resident, and Failed residency states.

The Game Instance facade provides:

- LoadRuntimePreview
- SetRuntimePreviewVisible
- UnloadRuntimePreview
- GetRuntimePreviewStatus

When controlling an actor directly, use AssignPreviewBakeData, LoadPreviewFromBakeData, SetPreviewVisible, UnloadPreview, and the renderable and component-count queries.

## Preparing the first approach

External Level endpoints on the Orbit side prepare the preview automatically. With **Preview Lead Distance** at 0 cm, preparation starts half an outer radius before the cylinder, up to 1 km early. A positive distance overrides the automatic range. Earlier preparation may use memory sooner. The transition boundary and player movement stay unchanged.

1. Check that the player or camera enters the preload range. A request may not have started while you are still far away.
2. If your game controls departure, poll **Get External Preview Status**. Begin the approach when `State` is `Ready` and `Renderable Content Ready` is true. Keep the game thread running so streaming can progress.
3. Stop waiting on `Failed` or a timeout appropriate for your project. Check `Failure` and `Seconds Without Progress`. Keep the orbit view available or let the player retry.
4. Start a fresh game session and compare the first and second descents. Earlier preparation can still leave rendering costs from dense instances and shader permutations.

## Presentation boundary

Runtime Preview realizes proxy Static Meshes and baked ISM/HISM/Foliage instance batches under one root. It intentionally excludes gameplay-actor duplication, collision, navigation, and tick-based behavior.

Loaded and Renderable are different. A Resident preview can still require render-resource readiness before presentation switches.

## Runtime Budget

**PlanetX Runtime** project settings select Follow Engine Scalability or a fixed profile. Proxy Bake Quality is immutable geometry quality for a published revision; Runtime Budget controls per-frame realization and residency work. They are independent.

## Observation

Use `Stat PlanetXMemory`, `Stat PlanetXResources`, `Stat PlanetXProxy`, and `Stat PlanetXRuntime` to inspect memory, resources, rendering, and runtime-service cost. Also review `PlanetX.MemoryBudgetMB` and automatic-material MID budget warnings.
