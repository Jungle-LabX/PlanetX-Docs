# Known Issues

This page lists active limitations that remain in the current Fab release.

## Current status

- **Published Fab release:** PlanetX 1.0.2
- **Report issues:** [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com)

See the [release notes](/release-notes) for earlier changes.

## Missing generated files

If a padding preview or **Apply & Build** fails after a project move, check the first missing package in the Output Log. Verify that the proxies, generated materials and runtime visuals match the revision referenced by the Planet Asset. Keep the project intact. Renaming another revision or deleting the generated folder can break references. If you cannot recover the original files, keep a copy of the project and contact support with the log.

## Active issues

### Bidirectional Representation Domain conversion

Changing an Actor between Ground and Orbit does not reconstruct the previous state in both directions. **Presentation Scope: Global** only keeps authored visibility across presentations; it is not coordinate, transform, loading, or state conversion.

### Transition Resource Build and PCG output

PCG-generated resources can be absent from a Transition Resource when the generated output is unavailable, stale, or unsaved. PlanetX does not automatically generate, save, or cook PCG output. Verify the generated resources before building and again in a packaged build.

### Section Proxy at lower scalability presets

Section Proxy visibility can depend on scalability, runtime budget, authored cull distance, residency, or generated-resource availability. Validate the project's target presets in PIE and packaged Win64 before relying on lower presets.

### Runtime distance culling with PCG and Landscape content

In the Electric Dreams reproduction, PCG- and Landscape-derived Section Proxies can stop rendering at runtime distance. The root cause must be isolated between authored culling, runtime budget, residency/loading, and generated-resource coverage before a rendering fix is released.

### PlanetX Mode visibility filtering

PlanetX Mode can still apply its presentation filtering in the editor. The 1.0.1 native-gizmo fallback does not add persisted user-controlled visibility filters. Exit PlanetX Mode when project-owned visibility filtering is required.

### Landscape Material compatibility

Complex or project-specific Landscape Material Graphs can diverge after Proxy Bake. Use and validate a dedicated proxy material where needed.

### Multi-island padding

Split the source or provide explicit spacing when independent island padding is required.

## Before reporting

Include the PlanetX and Unreal Engine versions, exact reproduction steps, whether the issue occurs in Editor, PIE, or packaged Win64, and relevant logs or diagnostics. Send the smallest safe reproduction to [jungle.labx@gmail.com](mailto:jungle.labx@gmail.com).
