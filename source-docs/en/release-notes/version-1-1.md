# PlanetX 1.1.0

{{releaseStatus}} · Win64 · Unreal Engine 5.7, 5.8 and 5.9. This update changes how PlanetX saves a bake, collects foliage and prepares the first descent.

## Should I bake again?

Open a copy of your project and try the existing Planet Asset first. If its preview, ground and return trip look right, keep the bake. If you see gaps in foliage or a flat gray landscape, bake the affected section again to regenerate those files. A plugin update alone cannot restore instances that were never saved.

[Upgrade checklist](upgrade-1-1.md) · [Electric Dreams measurements](benchmarks-1-1.md) · [PlanetX 1.0.1](version-1-0.md)

## First bake of an External Level

A UE 5.8.4 report helped us track down two failures in **Bake in Editor**. With a World Partition ground map, High quality, 236 sources and one output partition, the first save stopped at `PlanetAssetCommitAndSave`. On one attempt the editor then crashed while writing the failure report.

- **Unexpected actor.** The generated preview world check now skips temporary engine helpers such as `ChaosDebugDrawActor`. It still blocks unexpected actors that would be saved. You can retry the original settings without deleting the generated folder or disabling Chaos drawing.
- **Crash while writing the report.** Rollback can reload the Planet Asset. PlanetX resolves it again before `WriteGeneratedVisualSnapshot` reads it. We reproduced the blocked editor save and tested report writing after a forced failure. We did not reproduce the exact access violation on the original project.
- **A separate 2 × 2 clipping failure.** Intersections retain their height and source edge through clipping. PlanetX still checks for gaps, overlap and reversed triangles. On a synthetic wall matching the reported error, the area difference fell from 0.015240144 to 0.000000410576 cm². We checked 10,053 synthetic inputs and two Electric Dreams maps. The original geometry was unavailable.

For the exact messages and retry steps, see [Proxy Bake issues](../troubleshooting/proxy-bake-troubleshooting.md).

## Source selection, geometry and storage

- **Scan Sources** distinguishes helper components from visible content, respects explicit roles and records omissions. Inspect unfamiliar renderable components in Source Review. A new engine component may still need an adapter.
- **PCG, ISM and HISM** use placement and parent information to keep repeated and nested instances distinct. An instance can contribute at a partition edge even if its pivot is outside. This recovered 110 missing instances in the Forest test. A separate nested Level Instance scene recovered all 32 previously missing placements.
- **Landscape** prepares the materials used by the source components. The four Forest color textures that had baked to one neutral color contained distinct image data after regeneration.
- **Repeated edits** can reuse unchanged instance pages. PlanetX packs transforms more tightly and checks landscape cache size and integrity. In one High bake on PCG Forest, time inside the plugin fell from 25.300 to 14.249 seconds. Peak working set rose slightly. [See the setup, output sizes and limits](benchmarks-1-1.md).
- **Cancel or retry.** PlanetX stages output and checks which files belong to the job before cleanup. Tested failures and cancellation preserved the earlier files. If a disk write or rollback fails, keep the report and check the saved references before retrying.

## Planet Asset Editor and PlanetX Mode

- Focus a selected section with **F**. The editor distinguishes a stale link from missing files and points to repair, restore or rebake as appropriate. Restore missing referenced assets from the same revision first.
- **Build Padding Material Preview** can recover an empty package after a failed load. Existing files and unsaved edits stay protected. **Apply & Build** tells you when the Planet Asset needs to be checked out before saving.
- If only a generated material revision path changes, a compatible single slot can show the current proxy surface at runtime. Run **Apply & Build** and save to rebuild the boundary blend. Compare **Reduce Edge Streaks** with the default before adopting it, since it can change contrast and color.

## Orbit, Transition and Ground

- External Level previews start earlier with the default lead distance. Ready groups can appear while others stream in. Terrain LOD changes in stages and the handoff checks ground, proxy and rendering readiness. This also addresses a dark first ground view seen on UE 5.7. Fast approaches can still show progressive loading or long frames.
- Multiple placements of one planet keep separate preview state. Previews follow a moved planet. If an arrival times out, use **Get Last Travel Attempt** to inspect the cause.
- For Movie Render Queue, use the section preparation time observed in PIE as a starting point for **Engine Warm Up Count**. Check the first frame of each shot at the target quality level.

[Preparing the first approach](../runtime/runtime-preview-budget.md) · [Preview and material editing](../visuals/visual-editor.md) · [Known issues](/known-issues)

## Engine versions and packaging

Win64 builds were tested on UE 5.7.4, 5.8.4 and 5.9.0. Each package passed 47 automated checks, including three with expected warnings, and loaded all 24 supplied assets. The cooker requests the default sphere and space background for a runtime-spawned Environment. The large-map runs and packaged travel checks used earlier development builds.

World Partition maps can supply bake input. Runtime entry into a World Partition ground level remains unsupported. Keep PCG output generated and saved before building. See [Compatibility and limitations](../overview/compatibility-limitations.md).
