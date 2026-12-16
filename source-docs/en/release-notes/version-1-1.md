# PlanetX 1.1.0

{{releaseStatus}} · UE 5.7, 5.8, 5.9 · Win64

## Do I need to rebake?

**Keep sections that already look right in PlanetX 1.0.1.** In a copy of your project, open the existing Planet Asset and try landing and returning to orbit.

If trees are missing or a landscape baked gray, rebake only the affected sections. Updating the plugin alone cannot restore data missing from a saved bake.

## When the first bake stops

**Saving an External Level.** A user on UE 5.8.4 reported that **Bake in Editor** stopped at the final save. PlanetX had mistaken a temporary debug actor for one the preview would save. We now skip temporary helpers that will never be saved. If you saw `ChaosDebugDrawActor`, retry on 1.1.0 with the same settings and folder.

**Clipping a 2 × 2 grid.** Rounding the height of an intersection could change a triangle’s area at a partition edge. Clipping now preserves that height. Retry the original layout without moving the level into a single cell.

**Editor crash after a failed save.** Rolling back can reload the Planet Asset. The error reporter now looks up the asset again before reading it. On cancellation or a failed save, PlanetX protects the previous output and cleans up temporary files belonging to that job.

## Terrain and foliage

**Missing trees at section edges.** A tree could overlap a section but fall outside the bake because its pivot was beyond the edge. PlanetX now checks the bounds of ISM and HISM instances, including trees placed by PCG. It also distinguishes nested Level Instances by their parent placement.

**Gray landscapes and mismatched materials.** Baking now uses the materials assigned to the source landscape. If the surface looks right after a rebake but its edge still looks wrong, run **Apply & Build** in Preview and save to refresh the blend.

## Fewer steps in the editor

- **Find a section** — Select it in PlanetX Mode and press **F** to frame it.
- **Check what will bake** — **Scan Sources** filters out helpers and shows why it skipped a component. Override its role in Source Review if it belongs in the bake.
- **Retry padding** — If a failed load left an empty package, run **Build Padding Material Preview** again. If the asset is read-only, the editor prompts you to check it out before **Apply & Build**.

## Landing and returning to orbit

Trees and terrain could appear all at once on first descent. Previews now load earlier and show each group as it becomes ready. Terrain switches between levels of detail (LODs) in stages. Leave **Preview Lead Distance** at **0 cm** for automatic preparation. Some vegetation can still appear late on fast approaches.

On UE 5.7, PlanetX also checks rendering readiness to reduce dark terrain on first landing. If travel fails, **Get Last Travel Attempt** tells you why.

You can bake a World Partition map in the editor. Use a non-partitioned ground level for runtime entry.

## Bake time and output size

PlanetX reuses unchanged instance data and writes it more efficiently. In Electric Dreams PCG Forest, bake time fell **from 25.300 to 14.249 seconds** and new files totaled **121.999 MB, down from 290.876 MB**. Peak memory use rose slightly.

We ran 1.0.1 and a 1.1.0 development build once each on matching inputs. Cache and shutdown conditions differed. Results vary by project.
