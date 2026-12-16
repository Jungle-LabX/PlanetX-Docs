# Upgrading from PlanetX 1.0.1

PlanetX 1.1.0 · {{releaseStatus}}. Check the version offered for your engine on Fab and confirm the installed version under **Edit → Plugins** before following these steps.

## Keep a working copy

1. Save and close the editor. Back up the project or record a source-control revision containing the maps, Planet Assets, proxies, generated materials and runtime visuals together.
2. Install the matching Win64 plugin for UE 5.7, 5.8 or 5.9 in a copy of the project. Enable GeometryProcessing and PCG. Keep the original engine version for your first check where possible.
3. Open the existing Planet Asset. Check **Preview** and run **Full Validate** in Diagnostics before changing source roles or saving new output.

In a UE 5.8 sample baked with 1.0.1, all 33 tracked files were preserved when tested on UE 5.8 and 5.9. We did not try to open those 5.8 assets in 5.7. Install the 5.7 plugin for a native 5.7 project. It cannot downgrade newer engine assets.

## Which action fits the symptom?

| What you see | Next step |
| --- | --- |
| Preview, material and round trip look correct | Keep the existing bake. |
| First External Level save stopped on `ChaosDebugDrawActor` | Retry the original grid and quality on 1.1.0. Keep the generated folder intact. |
| Gaps along partition edges or neutral gray terrain | Check the source and saved PCG output. Run **Scan Sources**, review exclusions and bake the affected section again. |
| A missing package or mismatched revision | Restore the matching files first, then run **Full Validate**. If only a transition mesh is missing and the source and saved information match, use **Repair in Editor** when offered. |
| Material changed after a rebake | Check the slot in Preview. Check out the Planet Asset, run **Build Padding Material Preview**, then **Apply & Build** and save. |
| Read-only asset or unsaved changes | Resolve checkout or save the intended edits first. Keep unrelated edits and packages intact. |
| Commit and rollback both failed | Stop. Preserve the log and files. Compare the Planet Asset and manifest on disk with the last good revision before another write. |

## Validate before replacing the original

- Check orbit, descent, landing and return twice in PIE. Look for missing foliage, a surface color change, a stale boundary blend and delays on the first visit.
- Start with the default **Preview Lead Distance** of 0 cm. External Level previews begin half an outer radius early, capped at 1 km. An explicit positive value takes precedence. Earlier requests can use memory sooner.
- Check the same route in a packaged Win64 build at the target scalability level. Confirm the background, travel destination and first rendered frame. The World Partition ground-entry restriction still applies.
- If you need to roll back, restore the original project, generated files, engine and plugin together. Keep the trial copy until you have checked the original.

[Install the plugin](../getting-started/installation.md) · [Proxy Bake issues](../troubleshooting/proxy-bake-troubleshooting.md) · [1.0.1 release notes](version-1-0.md)
