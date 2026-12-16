# Proxy Bake Issues

## First External Level bake stops during save

Check the actor name after `Generated RuntimePreviewWorld is impure` and the first failing pass. If `ChaosDebugDrawActor` appears during `PlanetAssetCommitAndSave` on UE 5.8.4, retry with the same settings on 1.1.0. It handles transient helpers without deleting the generated folder or changing a console variable. For other persistent actors, check their names, classes and origins.

If the editor closed in `WriteGeneratedVisualSnapshot`, look for the first bake error before the crash. Keep the editor log, crash context and bake report. In 1.1.0 the report resolves the Planet Asset again after rollback.

## Partition clipping area conservation failed

For a small error near a boundary, retry on 1.1.0 with the original layout and grid. One reported 2 × 2 case measured 0.015240 cm² against a limit of 0.010000 cm². If it persists, record the source number, grid, error and allowance. Keep the check enabled so actual loss or duplication can be investigated.

## What we verified in 1.1.0

We reproduced the first save error in **Bake in Editor** on UE 5.8.4 and confirmed that the same bake completed after the fix. When we forced a final save to fail, the report was written and no new output or temporary files remained. We did not have the original map and could not reproduce the exact access violation.

On a synthetic wall matching the reported clipping error, the area difference fell from 0.015240144 to 0.000000410576 cm². We checked 10,053 synthetic inputs and two Electric Dreams maps. The checks for missing or duplicated geometry remain in place.

## Reporting a failure

Remove private data and local paths. Include your UE and PlanetX versions, execution mode, presentation, quality, partition count, first failing pass and full error text.

## Scan Sources is disabled

Confirm a valid Planet Asset, Section, and Source World. Stop PIE and ensure another external worker does not own the operation. If an External Level Section is opened from a different Level, the editor can request a move to the required Level.

## CompletedWithWarnings

Inspect SourceOmissions on BakeData. Each record stores Reason, PassId, actor and component path, class, and detail.

Typical reasons include:

- Spline Mesh deformation
- Unsupported component class
- Cloth or deformable content
- Missing mesh or LOD
- Projection range exceeded
- Unsupported or sky material
- Nondeterministic dynamic source
- Unavailable saved PCG managed resource

For intentional exclusion, author an explicit source policy or NoBake tag. For missing visible content, convert it to a supported Static Mesh, Instance, or Landscape source.

## Bake is stale

Changes to Planet Asset structure, Section placement, Source World content, Source Material, quality, or visual-generation input can make the revision stale. Scan, recalculate the plan, bake again, and run Full Validate.

## External Bake Monitor does not open

The browser Monitor is optional and does not own the Bake. If its local service or system browser cannot open, External Bake continues; use the Editor status and Unreal log for progress. Do not copy or share a complete Monitor URL because it contains a local session token.

The direct Worker hosts the Monitor while the Bake is active. Its service ends when the Worker exits, so an existing tab may show **Disconnected** after completion. Restart or return to Unreal Editor and select **Open External Bake Monitor** to host the latest durable result again. The previous tab is not migrated automatically.

## Large package

Packages over 512 MiB warn; publication fails over 1 GiB. Split large indivisible sources and review partition, shard, and instance-aggregation output. The 128 MiB source-spool target is not the final uasset size.
