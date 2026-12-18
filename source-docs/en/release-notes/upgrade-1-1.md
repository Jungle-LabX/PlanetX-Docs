# Upgrading from PlanetX 1.0.1

PlanetX 1.1.0 · {{releaseStatus}}. Choose the version for your Unreal Engine release on Fab and test it on a copy of your project first.

## Start with your existing bake

1. Close the editor. Back up the maps, Planet Assets, proxies, generated materials and runtime visuals at the same revision.
2. Install the matching Win64 plugin. Under **Edit → Plugins**, confirm the PlanetX version and enable **GeometryProcessing** and **PCG**.
3. Open the existing Planet Asset, check **Preview** and run **Full Validate** in Diagnostics. If landing and returning to orbit in PIE look right, keep the bake.

## If the result looks different

- **Missing trees or gray terrain** — Check that PCG output was saved. Run **Scan Sources**, review exclusions and rebake just the affected section.
- **A mismatched edge** — If the Planet Asset is read-only, check it out. In Preview, run **Build Padding Material Preview**, then **Apply & Build** and save.
- **Missing files** — Restore the same revision first. If only a transition mesh is missing and the source still matches, use **Repair in Editor** when offered.
- **Both commit and rollback failed** — Stop saving. Keep the log and files. Compare the Planet Asset and manifest on disk with the last working revision.

## Editor and rendering tips

- Try **Reduce Edge Streaks** if you see streaks along the blend. Compare it with the default because it can also change color and contrast.
- Placements of the same planet now keep separate previews. Move a planet and the preview follows it.
- If the terrain appears late in a Movie Render Queue shot, use the preparation time observed in PIE as a starting point for **Engine Warm Up Count**.
- The default **Preview Lead Distance** starts loading half an outer radius early, up to 1 km. A positive distance still overrides that setting.

## Before replacing your project

Compare the first and second landings. Check the background, materials and destination in a packaged Win64 build. To roll back, restore the project, generated files, engine and plugin together.

We reopened a 1.0.1 sample made on UE 5.8 in 5.8 and 5.9. Its 33 tracked files stayed intact. Use the 5.7 plugin with a native 5.7 project. It cannot downgrade assets saved in a newer engine.

[Installation](../getting-started/installation.md) · [Proxy Bake issues](../troubleshooting/proxy-bake-troubleshooting.md) · [PlanetX 1.0.1](version-1-0.md)
